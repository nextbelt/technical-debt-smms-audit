/**
 * Code Scanner - Multi-language AST analysis using Tree-sitter
 * Detects: God functions, N+1 queries, cognitive complexity, dead code
 * 
 * Architecture:
 * - Single-Pass Visitor Pattern: Traverse AST once, dispatch to multiple detectors
 * - Refined N+1 Detection: Only flags actual DB/ORM calls, not generic awaits
 * - SonarQube-style Complexity: Weighted by nesting depth
 * 
 * Robust Error Handling:
 * - Batch processing with isolation
 * - File size limits to prevent memory issues
 * - Timeout protection for large files
 * - Graceful degradation on parser failures
 */

/// <reference path="../types/tree-sitter.d.ts" />

import Parser from 'tree-sitter';
import TypeScript from 'tree-sitter-typescript';
import Python from 'tree-sitter-python';
import JavaScript from 'tree-sitter-javascript';
import { readFileSync, statSync, existsSync } from 'fs';
import { glob } from 'glob';
import * as path from 'path';
import { CodeSmell, DebtSeverity, ScanResult } from '../types';
import { calculateChurnScore } from '../utils/git-helper';
import { 
  loadCoverageReport, 
  getFileCoverage, 
  CoverageReport 
} from '../utils/coverage-helper';
import { Logger } from '../utils/logger';

const logger = new Logger('CodeScanner');

// Configuration constants
const MAX_FILE_SIZE_BYTES = 1024 * 1024; // 1MB - skip larger files
const BATCH_SIZE = 50;
const PROGRESS_LOG_INTERVAL = 25; // Log every N files

interface ParserConfig {
  language: string;
  parser: any;
  extensions: string[];
}

interface ScanProgress {
  total: number;
  processed: number;
  errors: number;
  skipped: number;
}

/**
 * Visitor Context - passed through single-pass traversal
 */
interface VisitorContext {
  filePath: string;
  content: string;
  smells: CodeSmell[];
  loopDepth: number;        // Track if we're inside a loop
  tryDepth: number;         // Track if we're inside a try block
  functionDepth: number;    // Track nesting depth for complexity
  currentFunction: Parser.SyntaxNode | null;
  isEntryPoint: boolean;    // API routes, middleware = higher severity
  isReactComponent: boolean; // For React-specific detections
  isMiddleware: boolean;    // For middleware-specific detections
  isPython: boolean;        // Language-specific rules
  isAsync: boolean;         // Track if inside async function
}

/**
 * Entry point patterns - debt in these paths is more dangerous
 * These are the "front doors" of the application
 */
const ENTRY_POINT_PATTERNS = [
  '/routes/',
  '/api/',
  '/middleware/',
  '/controllers/',
  '/handlers/',
  '/endpoints/',
  '/pages/api/',  // Next.js API routes
  '/app/api/',    // Next.js 13+ API routes
];

/**
 * Acceptable magic numbers that should NOT be flagged
 * Includes common programming constants and HTTP status codes
 */
const ACCEPTABLE_MAGIC_NUMBERS = new Set([
  // Basic math constants
  0, 1, 2, -1, 0.5, 0.25, 0.75,
  // Powers of 2 (common in programming)
  4, 8, 16, 32, 64, 128, 256, 512, 1024,
  // Time constants (when named)
  10, 24, 60, 100, 1000,
  // HTTP Status Codes
  200, 201, 202, 204,
  400, 401, 403, 404, 405, 409, 422,
  500, 501, 502, 503, 504,
  // Common array/page sizes
  5, 10, 20, 25, 50, 100,
]);

/**
 * DB/ORM patterns for N+1 detection
 */
const DB_CALL_PATTERNS = {
  // Python ORM patterns
  python: [
    /\.(query|filter|filter_by|get|all|first|one|execute|fetchone|fetchall|fetchmany)\s*\(/,
    /\.(find|find_one|find_many|insert|update|delete|aggregate)\s*\(/,
    /session\.(query|execute|get)/,
    /cursor\.(execute|fetchone|fetchall)/,
  ],
  // JavaScript/TypeScript ORM patterns
  typescript: [
    /\.(find|findOne|findMany|findFirst|findUnique|query|execute)\s*\(/,
    /\.(select|insert|update|delete|where|from)\s*\(/,
    /await\s+db\./,
    /await\s+prisma\./,
    /await\s+knex\./,
    /await\s+sequelize\./,
    /\.createQueryBuilder\s*\(/,
  ],
};

/**
 * Global mutable state patterns - dangerous in async/middleware contexts
 * These can cause race conditions when mutated concurrently
 */
const GLOBAL_MUTABLE_PATTERNS = {
  // Python global mutables
  python: [
    /^[A-Z_]+\s*=\s*\{\}/m,           // CACHE = {}
    /^[A-Z_]+\s*=\s*\[\]/m,           // ITEMS = []
    /^_[a-z_]+\s*=\s*\{\}/m,          // _cache = {}
    /^_[a-z_]+\s*=\s*\[\]/m,          // _items = []
  ],
  // JavaScript/TypeScript global mutables
  typescript: [
    /^(?:let|var)\s+[A-Z_]+\s*=\s*\{\}/m,
    /^(?:let|var)\s+[A-Z_]+\s*=\s*\[\]/m,
    /^(?:let|var)\s+_[a-z_]+\s*=\s*\{\}/m,
    /^(?:let|var)\s+_[a-z_]+\s*=\s*\[\]/m,
  ],
};

/**
 * Suppression patterns for async error handling false positives
 * These patterns indicate error handling exists at a higher level
 */
const ASYNC_ERROR_SUPPRESSION = {
  // Files using React Query - errors handled via isError/error properties
  reactQueryImports: [
    /@tanstack\/react-query/,
    /react-query/,
    /useQuery/,
    /useMutation/,
    /useInfiniteQuery/,
  ],
  // Files that are service/API layers - throw by design for consumers to catch
  serviceLayerPatterns: [
    /\/api\//,
    /\/services\//,
    /Api\.ts$/,
    /Service\.ts$/,
    /\.service\.ts$/,
    /\.api\.ts$/,
  ],
  // Offline-first patterns - errors queued for retry, not lost
  offlineFirstPatterns: [
    /offlineDatabase/i,
    /syncService/i,
    /offlineSync/i,
    /AsyncStorage/,
    /localforage/i,
    /indexedDB/i,
  ],
  // Zustand/Redux stores - errors propagate to UI layer
  storePatterns: [
    /\/store\//,
    /Store\.ts$/,
    /Slice\.ts$/,
    /zustand/,
    /create\s*\(\s*\(/,  // Zustand create pattern
  ],
};

/**
 * Database session/connection patterns for middleware detection
 */
const DB_SESSION_PATTERNS = [
  // Python
  /from\s+.*(?:database|db|models?).*import.*Session/i,
  /SessionLocal\s*\(/,
  /get_db\s*\(/,
  /Session\s*\(\s*\)/,
  /create_engine\s*\(/,
  /sessionmaker\s*\(/,
  // JavaScript/TypeScript
  /new\s+(?:PrismaClient|Sequelize|Knex)\s*\(/,
  /createConnection\s*\(/,
  /getConnection\s*\(/,
  /getRepository\s*\(/,
];

/**
 * Security-sensitive identifier patterns
 * String manipulation on these can cause tenant isolation issues
 */
const SECURITY_IDENTIFIER_KEYWORDS = [
  'tenant', 'user', 'org', 'organization', 'account', 'customer',
  'workspace', 'team', 'company', 'client', 'owner',
];

export class CodeScanner {
  private parsers: Map<string, Parser>;
  private configs: ParserConfig[];
  private coverageReport: CoverageReport | null = null;
  private projectRoot: string = '.';
  private testFiles: Set<string> = new Set();

  constructor() {
    this.parsers = new Map();
    this.configs = [
      {
        language: 'typescript',
        parser: TypeScript.typescript,
        extensions: ['.ts'],
      },
      {
        language: 'tsx',
        parser: TypeScript.tsx,
        extensions: ['.tsx'],
      },
      {
        language: 'javascript',
        parser: JavaScript,
        extensions: ['.js', '.jsx'],
      },
      {
        language: 'python',
        parser: Python,
        extensions: ['.py'],
      },
    ];

    this.initializeParsers();
  }

  private initializeParsers(): void {
    for (const config of this.configs) {
      const parser = new Parser();
      parser.setLanguage(config.parser);
      this.parsers.set(config.language, parser);
    }
  }

  async scanFiles(patterns: string[], excludePatterns: string[] = []): Promise<ScanResult> {
    logger.info('═══════════════════════════════════════════════════════════════');
    logger.info('Starting TDCS Code Scan');
    logger.info('═══════════════════════════════════════════════════════════════');
    
    let files: string[] = [];
    try {
      files = await glob(patterns, { ignore: excludePatterns });
      logger.info(`Found ${files.length} files matching patterns`);
    } catch (error) {
      logger.error(`Glob pattern error: ${error}`);
      return this.emptyResult();
    }

    // Determine project root from first pattern or first file
    if (patterns.length > 0) {
      const firstPattern = patterns[0].replace(/\*\*.*$/, '').replace(/\*.*$/, '');
      this.projectRoot = firstPattern || (files.length > 0 ? path.dirname(files[0]) : '.');
    }

    // Load coverage report for the project
    logger.info('Loading coverage report...');
    this.coverageReport = await loadCoverageReport(this.projectRoot);
    if (this.coverageReport) {
      logger.info(`Coverage loaded: ${this.coverageReport.files.size} files tracked`);
    } else {
      logger.info('No coverage report found - testing debt detection will be limited');
    }

    // Discover test files for public export monitoring
    await this.discoverTestFiles(this.projectRoot);
    logger.info(`Discovered ${this.testFiles.size} test files`);

    // Filter to only supported files and check sizes
    const supportedFiles: string[] = [];
    let skippedUnsupported = 0;
    let skippedTooLarge = 0;

    for (const file of files) {
      // Check if we have a parser for this file
      if (!this.getParserForFile(file)) {
        skippedUnsupported++;
        continue;
      }

      // Check file size
      try {
        const stats = statSync(file);
        if (stats.size > MAX_FILE_SIZE_BYTES) {
          logger.warn(`Skipping oversized file (${(stats.size / 1024 / 1024).toFixed(2)}MB): ${file}`);
          skippedTooLarge++;
          continue;
        }
        supportedFiles.push(file);
      } catch (error) {
        logger.warn(`Cannot stat file ${file}: ${error}`);
      }
    }

    logger.info(`Files to scan: ${supportedFiles.length} (skipped: ${skippedUnsupported} unsupported, ${skippedTooLarge} oversized)`);

    const smells: CodeSmell[] = [];
    let totalLines = 0;
    let totalComplexity = 0;
    let fileCount = 0;
    let errorCount = 0;

    const progress: ScanProgress = {
      total: supportedFiles.length,
      processed: 0,
      errors: 0,
      skipped: skippedUnsupported + skippedTooLarge,
    };

    // Process files in batches for better error isolation
    for (let batchStart = 0; batchStart < supportedFiles.length; batchStart += BATCH_SIZE) {
      const batchEnd = Math.min(batchStart + BATCH_SIZE, supportedFiles.length);
      const batch = supportedFiles.slice(batchStart, batchEnd);
      const batchNum = Math.floor(batchStart / BATCH_SIZE) + 1;
      const totalBatches = Math.ceil(supportedFiles.length / BATCH_SIZE);
      
      logger.info(`───────────────────────────────────────────────────────────────`);
      logger.info(`Batch ${batchNum}/${totalBatches} (files ${batchStart + 1}-${batchEnd})`);

      for (const file of batch) {
        try {
          const fileSmells = await this.scanFileSafe(file);
          smells.push(...fileSmells);

          const content = readFileSync(file, 'utf-8');
          const lines = content.split('\n').length;
          totalLines += lines;
          fileCount++;
          progress.processed++;

          // Periodic progress logging
          if (progress.processed % PROGRESS_LOG_INTERVAL === 0) {
            const pct = ((progress.processed / progress.total) * 100).toFixed(1);
            logger.info(`  Progress: ${progress.processed}/${progress.total} (${pct}%) - ${smells.length} issues found`);
          }
        } catch (error) {
          errorCount++;
          progress.errors++;
          const errorMsg = error instanceof Error ? error.message : String(error);
          // Truncate long error messages
          const shortError = errorMsg.length > 100 ? errorMsg.substring(0, 100) + '...' : errorMsg;
          logger.warn(`  [ERR ${errorCount}] ${file}: ${shortError}`);
          // Continue processing remaining files - graceful degradation
        }
      }
    }

    logger.info('═══════════════════════════════════════════════════════════════');
    logger.info(`Scan Complete:`);
    logger.info(`  ✓ Files scanned: ${fileCount}`);
    logger.info(`  ✗ Errors: ${errorCount}`);
    logger.info(`  ⊘ Skipped: ${progress.skipped}`);
    logger.info(`  🔍 Issues found: ${smells.length}`);
    logger.info('═══════════════════════════════════════════════════════════════');

    // Only calculate hotspots for successfully scanned files
    let hotspots: any[] = [];
    try {
      hotspots = await this.identifyHotspots(supportedFiles.slice(0, 100)); // Limit for performance
    } catch (error) {
      logger.warn(`Hotspot analysis failed (non-critical): ${error}`);
    }

    return {
      smells,
      metrics: {
        totalFiles: fileCount,
        totalLines,
        avgComplexity: fileCount > 0 ? totalComplexity / fileCount : 0,
        hotspots,
      },
      scannedAt: new Date().toISOString(),
    };
  }

  private emptyResult(): ScanResult {
    return {
      smells: [],
      metrics: {
        totalFiles: 0,
        totalLines: 0,
        avgComplexity: 0,
        hotspots: [],
      },
      scannedAt: new Date().toISOString(),
    };
  }

  /**
   * Safe file scanning wrapper with additional error isolation
   */
  private async scanFileSafe(filePath: string): Promise<CodeSmell[]> {
    try {
      return await this.scanFile(filePath);
    } catch (error) {
      // Log and return empty - don't let one file crash the entire scan
      const errorMsg = error instanceof Error ? error.message : String(error);
      logger.debug(`scanFileSafe caught error for ${filePath}: ${errorMsg}`);
      return [];
    }
  }

  private async scanFile(filePath: string): Promise<CodeSmell[]> {
    let content: string;
    try {
      content = readFileSync(filePath, 'utf-8');
    } catch (error) {
      logger.warn(`Cannot read file ${filePath}: ${error}`);
      return [];
    }

    const parser = this.getParserForFile(filePath);

    if (!parser) {
      return [];
    }

    let tree: Parser.Tree;
    try {
      tree = parser.parse(content);
    } catch (error) {
      logger.warn(`Parser failed for ${filePath}: ${error}`);
      return [];
    }

    const smells: CodeSmell[] = [];

    // Check file length (500-line rule) - file-level, not AST
    const lines = content.split('\n').length;
    if (lines > 2000) {
      smells.push({
        type: 'GOD_FILE',
        severity: DebtSeverity.CRITICAL,
        file: filePath,
        startLine: 1,
        endLine: lines,
        description: `File exceeds 2,000 lines (${lines} lines). Must be reduced to < 500 lines.`,
        metrics: { lines },
      });
    } else if (lines > 500) {
      smells.push({
        type: 'LARGE_FILE',
        severity: DebtSeverity.HIGH,
        file: filePath,
        startLine: 1,
        endLine: lines,
        description: `File exceeds 500 lines (${lines} lines). Consider modularization.`,
        metrics: { lines },
      });
    }

    // ═══════════════════════════════════════════════════════════════
    // SINGLE-PASS VISITOR PATTERN
    // Traverse the AST once, dispatch to all detectors per node
    // ═══════════════════════════════════════════════════════════════
    const isEntryPoint = this.isEntryPointFile(filePath);
    const isReactComponent = this.isReactFile(filePath, content);
    const isMiddleware = this.isMiddlewareFile(filePath);
    const isPython = filePath.endsWith('.py');
    
    const context: VisitorContext = {
      filePath,
      content,
      smells,
      loopDepth: 0,
      tryDepth: 0,
      functionDepth: 0,
      currentFunction: null,
      isEntryPoint,
      isReactComponent,
      isMiddleware,
      isPython,
      isAsync: false,
    };

    this.visitNode(tree.rootNode, context);

    // File-level checks (not AST-based)
    this.detectTestingIssues(filePath, smells, content);
    
    // React-specific file-level analysis
    if (isReactComponent) {
      this.detectReactStateManagementIssues(filePath, smells, content);
    }

    // Multi-tenant architecture checks (file-level)
    this.detectGlobalMutableState(filePath, smells, content, isPython);
    
    // Middleware-specific architecture checks
    if (isMiddleware) {
      this.detectMiddlewareDbAccess(filePath, smells, content);
    }

    return smells;
  }

  /**
   * Single-pass visitor - traverse AST once and dispatch to all detectors
   */
  private visitNode(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    // Update context based on node type
    const isLoop = this.isLoopNode(node);
    const isTry = node.type === 'try_statement';
    const isFunction = this.isFunctionNode(node);
    const isAsyncFunction = isFunction && (
      node.type === 'async_function_declaration' || 
      node.text.startsWith('async ') ||
      node.text.includes('async def')
    );

    if (isLoop) ctx.loopDepth++;
    if (isTry) ctx.tryDepth++;
    if (isFunction) {
      ctx.functionDepth++;
      ctx.currentFunction = node;
    }
    if (isAsyncFunction) ctx.isAsync = true;

    // ─────────────────────────────────────────────────────────────
    // Dispatch to all detectors for this node (single pass)
    // ─────────────────────────────────────────────────────────────
    
    // 1. Function analysis (God function, complexity)
    if (isFunction) {
      this.detectFunctionIssues(node, ctx);
    }

    // 2. N+1 Query detection (only inside loops, refined patterns)
    if (ctx.loopDepth > 0) {
      this.detectNPlusOneRefined(node, ctx);
    }

    // 3. Security issues (SQL injection, hardcoded secrets, eval, XSS)
    this.detectSecurityIssuesVisitor(node, ctx);

    // 4. Reliability issues (silent catch, unhandled promises)
    this.detectReliabilityIssuesVisitor(node, ctx);

    // 5. Performance issues (memory leaks, unbounded queries, sync in async)
    this.detectPerformanceIssuesVisitor(node, ctx);

    // 6. Dependency issues (tight coupling, deprecated APIs)
    this.detectDependencyIssuesVisitor(node, ctx);

    // 7. Documentation issues (missing JSDoc/docstring, magic numbers)
    if (isFunction && ctx.functionDepth === 1) {
      this.detectDocumentationIssuesVisitor(node, ctx);
    }

    // 8. Dead code detection
    this.detectDeadCodeVisitor(node, ctx);

    // 9. React-specific: Excessive hooks in component functions
    if (ctx.isReactComponent && isFunction) {
      this.detectReactHookSpaghetti(node, ctx);
    }

    // 10. Multi-tenant security: String normalization on identifiers
    this.detectTenantNormalizationRisk(node, ctx);

    // 11. Schema standardization: Vocabulary debt, naming conventions
    this.detectSchemaIssuesVisitor(node, ctx);

    // ─────────────────────────────────────────────────────────────
    // Recurse to children (SINGLE recursion for entire tree)
    // ─────────────────────────────────────────────────────────────
    for (let i = 0; i < node.childCount; i++) {
      this.visitNode(node.child(i)!, ctx);
    }

    // Restore context after leaving node
    if (isLoop) ctx.loopDepth--;
    if (isTry) ctx.tryDepth--;
    if (isFunction) {
      ctx.functionDepth--;
      ctx.currentFunction = null;
    }
    if (isAsyncFunction) ctx.isAsync = false;
  }

  // ═══════════════════════════════════════════════════════════════
  // DETECTOR METHODS (called from single-pass visitor)
  // ═══════════════════════════════════════════════════════════════

  /**
   * Detect function-level issues: God functions, cognitive complexity
   * Applies contextual severity escalation for entry points (API routes, middleware)
   */
  private detectFunctionIssues(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const startLine = node.startPosition.row + 1;
    const endLine = node.endPosition.row + 1;
    const functionLines = endLine - startLine + 1;
    const entryPointNote = ctx.isEntryPoint ? ' [ENTRY POINT - elevated severity]' : '';

    // God function detection (tiered thresholds)
    if (functionLines > 200) {
      ctx.smells.push({
        type: 'GOD_FUNCTION',
        severity: DebtSeverity.CRITICAL, // Already max
        file: ctx.filePath,
        startLine,
        endLine,
        description: `Function has ${functionLines} lines. Should be < 100 lines (CRITICAL threshold: 200).${entryPointNote}`,
        metrics: { lines: functionLines },
      });
    } else if (functionLines > 100) {
      ctx.smells.push({
        type: 'GOD_FUNCTION',
        severity: this.getContextualSeverity(DebtSeverity.HIGH, ctx),
        file: ctx.filePath,
        startLine,
        endLine,
        description: `Function has ${functionLines} lines. Should be < 100 lines.${entryPointNote}`,
        metrics: { lines: functionLines },
      });
    }

    // SonarQube-style Cognitive Complexity (weighted by nesting)
    const complexity = this.calculateCognitiveComplexityWeighted(node, 0);
    if (complexity > 15) {
      const baseSeverity = complexity > 25 ? DebtSeverity.HIGH : DebtSeverity.MEDIUM;
      ctx.smells.push({
        type: 'HIGH_COMPLEXITY',
        severity: this.getContextualSeverity(baseSeverity, ctx),
        file: ctx.filePath,
        startLine,
        endLine,
        description: `Cognitive complexity: ${complexity} (threshold: 15). Nested structures increase weight.${entryPointNote}`,
        metrics: { complexity },
      });

      // CRITICAL_TESTING_GAP: High complexity + low coverage
      this.detectUntestedComplexity(node, ctx, complexity);
    }

    // BRITTLE CODE: Hard dependencies and global state
    this.detectBrittleCode(node, ctx);
  }

  /**
   * SonarQube-style Cognitive Complexity - weighted by nesting depth
   * An if at root = +1, an if inside a for inside an if = +3
   */
  private calculateCognitiveComplexityWeighted(node: Parser.SyntaxNode, nestingLevel: number): number {
    let complexity = 0;

    // Structural complexity: +1 for control flow
    const structuralNodes = [
      'if_statement', 'for_statement', 'while_statement',
      'switch_statement', 'catch_clause', 'except_clause',
    ];

    // Nesting increments (these increase the nesting level)
    const nestingNodes = [
      'if_statement', 'for_statement', 'while_statement',
      'switch_statement', 'try_statement',
      'function_declaration', 'arrow_function', 'method_definition',
    ];

    // Hybrid complexity: adds to complexity based on type
    const hybridNodes = [
      'conditional_expression', // ternary operator
      'binary_expression',      // && and || chains
    ];

    if (structuralNodes.includes(node.type)) {
      // Base +1 plus nesting level bonus
      complexity += 1 + nestingLevel;
    }

    if (hybridNodes.includes(node.type)) {
      // Ternary and logical operators add complexity
      if (node.type === 'conditional_expression') {
        complexity += 1 + nestingLevel;
      }
      // Count logical operators in binary expressions
      if (node.type === 'binary_expression') {
        const operator = node.children.find(c => c.type === '&&' || c.type === '||');
        if (operator) {
          complexity += 1;
        }
      }
    }

    // else/elif add +1 (but not +nestingLevel since they're siblings)
    if (node.type === 'else_clause' || node.type === 'elif_clause') {
      complexity += 1;
    }

    // Recursively calculate for children
    const newNestingLevel = nestingNodes.includes(node.type) ? nestingLevel + 1 : nestingLevel;
    
    for (let i = 0; i < node.childCount; i++) {
      complexity += this.calculateCognitiveComplexityWeighted(node.child(i)!, newNestingLevel);
    }

    return complexity;
  }

  /**
   * Refined N+1 Detection - only flags actual DB/ORM calls, not generic awaits
   */
  private detectNPlusOneRefined(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    // Only check call expressions and await expressions
    if (node.type !== 'call_expression' && node.type !== 'await_expression') {
      return;
    }

    const nodeText = node.text;
    const startLine = node.startPosition.row + 1;
    
    // Determine which patterns to use based on file extension
    const isPython = ctx.filePath.endsWith('.py');
    const patterns = isPython ? DB_CALL_PATTERNS.python : DB_CALL_PATTERNS.typescript;

    // Check if this matches a DB call pattern
    const isDbCall = patterns.some(pattern => pattern.test(nodeText));

    if (isDbCall) {
      ctx.smells.push({
        type: 'N_PLUS_ONE',
        severity: DebtSeverity.HIGH,
        file: ctx.filePath,
        startLine,
        description: `N+1 Query: Database call inside loop (depth: ${ctx.loopDepth}). Use batch fetching or eager loading.`,
        metrics: { loopDepth: ctx.loopDepth },
      });
    }
  }

  /**
   * Security issues detector (visitor pattern)
   * Enhanced for Security & Compliance Agent
   */
  private detectSecurityIssuesVisitor(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const text = node.text;
    const startLine = node.startPosition.row + 1;

    // ─── SQL Injection Detection ───────────────────────────────────────
    if (node.type === 'binary_expression' || node.type === 'template_string' || 
        node.type === 'formatted_string' || node.type === 'f_string') {
      const lowerText = text.toLowerCase();
      if (
        (lowerText.includes('select') || lowerText.includes('insert') || 
         lowerText.includes('update') || lowerText.includes('delete') ||
         lowerText.includes('drop') || lowerText.includes('truncate')) &&
        (text.includes('+') || text.includes('${') || text.includes('{') || text.includes('.format('))
      ) {
        ctx.smells.push({
          type: 'SQL_INJECTION',
          severity: DebtSeverity.CRITICAL,
          file: ctx.filePath,
          startLine,
          description: 'Potential SQL injection: string interpolation in SQL query. Use parameterized queries.',
        });
      }
    }

    // Python f-string SQL injection
    if (ctx.isPython && (node.type === 'call' || node.type === 'call_expression')) {
      const callText = text.toLowerCase();
      if ((callText.includes('execute') || callText.includes('executemany')) && 
          (text.includes('f"') || text.includes("f'") || text.includes('.format('))) {
        ctx.smells.push({
          type: 'SQL_INJECTION',
          severity: DebtSeverity.CRITICAL,
          file: ctx.filePath,
          startLine,
          description: 'SQL injection via f-string in execute(). Use cursor.execute(sql, params).',
        });
      }
    }

    // ─── Hardcoded Secrets Detection ───────────────────────────────────
    if (node.type === 'assignment_expression' || node.type === 'variable_declarator' || 
        node.type === 'pair' || node.type === 'property_assignment' ||
        node.type === 'assignment' || node.type === 'keyword_argument') {
      const secretPatterns = [
        // Generic credential patterns
        /(?:password|passwd|pwd)\s*[:=]\s*['"`][^'"`]{4,}['"`]/i,
        /(?:secret|api[_-]?key|apikey|auth[_-]?key|authkey)\s*[:=]\s*['"`][^'"`]{8,}['"`]/i,
        /(?:token|auth[_-]?token|access[_-]?token|bearer)\s*[:=]\s*['"`][^'"`]{10,}['"`]/i,
        /(?:private[_-]?key|priv[_-]?key)\s*[:=]\s*['"`][^'"`]+['"`]/i,
        
        // Cloud provider patterns
        /(?:aws[_-]?access|aws[_-]?secret)\s*[:=]\s*['"`][A-Za-z0-9/+=]{16,}['"`]/i,
        /AKIA[0-9A-Z]{16}/,  // AWS Access Key ID
        /(?:azure[_-]?(?:key|secret|token))\s*[:=]\s*['"`][^'"`]+['"`]/i,
        /(?:gcp[_-]?(?:key|secret)|google[_-]?(?:api[_-]?key|secret))\s*[:=]\s*['"`][^'"`]+['"`]/i,
        
        // API key formats
        /['"`](?:sk-|pk_live_|pk_test_|rk_live_|rk_test_)[a-zA-Z0-9]{20,}['"`]/,
        /['"`]Bearer\s+[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_.+/=]+['"`]/, // JWT
        
        // Database connection strings
        /(?:postgres|mysql|mongodb|redis):\/\/[^:]+:[^@]+@/i,
        /(?:connection[_-]?string|conn[_-]?str)\s*[:=]\s*['"`][^'"`]*(?:password|pwd)=[^'"`]+['"`]/i,
      ];
      
      for (const pattern of secretPatterns) {
        if (pattern.test(text)) {
          // Skip if it's clearly a placeholder or env reference
          if (/\$\{|process\.env|os\.environ|getenv|config\[|settings\./i.test(text)) {
            continue;
          }
          ctx.smells.push({
            type: 'HARDCODED_SECRET',
            severity: DebtSeverity.CRITICAL,
            file: ctx.filePath,
            startLine,
            description: 'Hardcoded secret detected. Move to environment variables or secret manager.',
          });
          break;
        }
      }
    }

    // ─── Dangerous Eval/Exec Detection ─────────────────────────────────
    if (node.type === 'call_expression' || node.type === 'call') {
      const callText = text;
      
      // JavaScript/TypeScript eval variants
      if (/^eval\s*\(/.test(callText) || 
          /new\s+Function\s*\(/.test(callText) ||
          /setTimeout\s*\(\s*['"`]/.test(callText) ||
          /setInterval\s*\(\s*['"`]/.test(callText)) {
        ctx.smells.push({
          type: 'DANGEROUS_EVAL',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'Dangerous code execution: eval/Function/setTimeout with string. Use function references instead.',
        });
      }
      
      // Python exec/eval
      if (ctx.isPython && (/^exec\s*\(/.test(callText) || /^eval\s*\(/.test(callText))) {
        ctx.smells.push({
          type: 'DANGEROUS_EVAL',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'Dangerous exec()/eval() usage. Use ast.literal_eval() for data or refactor to avoid.',
        });
      }
      
      // Shell injection via subprocess
      if (ctx.isPython && /(?:subprocess|os)\s*\.\s*(?:system|popen|call|run)\s*\(/.test(callText)) {
        if (/shell\s*=\s*True/i.test(callText) || text.includes('+') || text.includes('f"') || text.includes("f'")) {
          ctx.smells.push({
            type: 'SHELL_INJECTION',
            severity: DebtSeverity.CRITICAL,
            file: ctx.filePath,
            startLine,
            description: 'Potential shell injection: shell=True with user input. Use subprocess.run() with list args.',
          });
        }
      }
    }

    // ─── XSS Risk Detection ────────────────────────────────────────────
    if (node.type === 'jsx_attribute' || node.type === 'property_assignment' ||
        node.type === 'assignment_expression') {
      if (/dangerouslySetInnerHTML/i.test(text)) {
        ctx.smells.push({
          type: 'XSS_RISK',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'XSS risk: dangerouslySetInnerHTML used. Sanitize input with DOMPurify.',
        });
      }
    }
    
    // Direct innerHTML assignment
    if (node.type === 'assignment_expression' || node.type === 'binary_expression') {
      if (/\.innerHTML\s*=/.test(text) || /\.outerHTML\s*=/.test(text)) {
        ctx.smells.push({
          type: 'XSS_RISK',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'XSS risk: direct innerHTML assignment. Use textContent or sanitize HTML.',
        });
      }
      if (/document\.write\s*\(/.test(text)) {
        ctx.smells.push({
          type: 'XSS_RISK',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'XSS risk: document.write() used. Use DOM manipulation methods instead.',
        });
      }
    }

    // ─── Insecure Randomness Detection ─────────────────────────────────
    if (node.type === 'call_expression' || node.type === 'call') {
      const callText = text;
      // Check if used in security-sensitive context
      const securityContext = /(?:password|token|secret|key|salt|nonce|id|session)/i.test(ctx.content.slice(0, node.startIndex + 200));
      
      if (/Math\.random\s*\(/.test(callText) && securityContext) {
        ctx.smells.push({
          type: 'INSECURE_RANDOM',
          severity: DebtSeverity.MEDIUM,
          file: ctx.filePath,
          startLine,
          description: 'Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes().',
        });
      }
      
      if (ctx.isPython && /random\.(random|randint|choice|shuffle)\s*\(/.test(callText) && securityContext) {
        ctx.smells.push({
          type: 'INSECURE_RANDOM',
          severity: DebtSeverity.MEDIUM,
          file: ctx.filePath,
          startLine,
          description: 'Insecure randomness in security context. Use secrets module instead.',
        });
      }
    }

    // ─── Weak Cryptography Detection ───────────────────────────────────
    if (node.type === 'call_expression' || node.type === 'call' || 
        node.type === 'import_statement' || node.type === 'import_from_statement') {
      const weakCryptoPatterns = [
        /\bmd5\s*\(/i,
        /\bsha1\s*\(/i,
        /hashlib\.md5/i,
        /hashlib\.sha1/i,
        /createHash\s*\(\s*['"](?:md5|sha1)['"]\s*\)/i,
        /\bDES\b/,
        /\bRC4\b/,
        /\b3DES\b/,
      ];
      
      for (const pattern of weakCryptoPatterns) {
        if (pattern.test(text)) {
          ctx.smells.push({
            type: 'WEAK_CRYPTO',
            severity: DebtSeverity.HIGH,
            file: ctx.filePath,
            startLine,
            description: 'Weak cryptographic algorithm (MD5/SHA1/DES/RC4). Use SHA-256+ or AES-256.',
          });
          break;
        }
      }
    }

    // ─── Path Traversal Detection ──────────────────────────────────────
    if (node.type === 'call_expression' || node.type === 'call') {
      const fileOps = /(?:readFile|writeFile|open|read|write|unlink|mkdir|rmdir|rename)\s*\(/;
      if (fileOps.test(text)) {
        // Check if path comes from user input without sanitization
        if ((text.includes('+') || text.includes('${') || text.includes('.join(')) &&
            !text.includes('path.normalize') && !text.includes('path.resolve') &&
            !text.includes('os.path.abspath') && !text.includes('sanitize')) {
          ctx.smells.push({
            type: 'PATH_TRAVERSAL',
            severity: DebtSeverity.HIGH,
            file: ctx.filePath,
            startLine,
            description: 'Potential path traversal: file operation with dynamic path. Validate and normalize paths.',
          });
        }
      }
    }
  }

  /**
   * Performance issues detector (visitor pattern)
   * For Performance & Resource Agent
   */
  private detectPerformanceIssuesVisitor(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const text = node.text;
    const startLine = node.startPosition.row + 1;

    // ─── Unbounded Query Detection ─────────────────────────────────────
    if (node.type === 'call_expression' || node.type === 'call') {
      // Find all without LIMIT
      if (/\.(?:find|query|select)\s*\(\s*\{\s*\}\s*\)/.test(text) ||
          /\.(?:find_all|all|fetchall)\s*\(\s*\)/.test(text)) {
        // Check if LIMIT is nearby in the chain
        if (!text.includes('limit') && !text.includes('LIMIT') && 
            !text.includes('take') && !text.includes('first(')) {
          ctx.smells.push({
            type: 'UNBOUNDED_QUERY',
            severity: DebtSeverity.HIGH,
            file: ctx.filePath,
            startLine,
            description: 'Unbounded database query without LIMIT. Add pagination to prevent memory issues.',
          });
        }
      }
      
      // SELECT * without pagination
      if (/SELECT\s+\*\s+FROM/i.test(text) && !/LIMIT\s+\d+/i.test(text)) {
        ctx.smells.push({
          type: 'UNBOUNDED_QUERY',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'SELECT * without LIMIT clause. Specify columns and add pagination.',
        });
      }
    }

    // ─── Memory Leak Patterns ──────────────────────────────────────────
    // Event listener without cleanup
    if (node.type === 'call_expression' && /addEventListener\s*\(/.test(text)) {
      // Check if there's a corresponding removeEventListener in the same function
      if (ctx.currentFunction && !ctx.currentFunction.text.includes('removeEventListener')) {
        ctx.smells.push({
          type: 'MEMORY_LEAK',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'Event listener added without corresponding removeEventListener. Add cleanup in useEffect return or componentWillUnmount.',
        });
      }
    }
    
    // setInterval without clearInterval
    if (node.type === 'call_expression' && /setInterval\s*\(/.test(text)) {
      if (ctx.currentFunction && !ctx.currentFunction.text.includes('clearInterval')) {
        ctx.smells.push({
          type: 'MEMORY_LEAK',
          severity: DebtSeverity.HIGH,
          file: ctx.filePath,
          startLine,
          description: 'setInterval without clearInterval. Store interval ID and clear on cleanup.',
        });
      }
    }

    // ─── Inefficient Loop Patterns ─────────────────────────────────────
    if (node.type === 'for_statement' || node.type === 'for_in_statement') {
      const loopText = text;
      
      // Accessing .length in loop condition (JS performance anti-pattern)
      if (/for\s*\([^;]*;\s*\w+\s*<\s*\w+\.length\s*;/.test(loopText)) {
        ctx.smells.push({
          type: 'INEFFICIENT_LOOP',
          severity: DebtSeverity.LOW,
          file: ctx.filePath,
          startLine,
          description: 'Accessing .length in loop condition. Cache length in a variable for better performance.',
        });
      }
    }

    // Chained filter().map() - could be single pass
    if (node.type === 'call_expression') {
      if (/\.filter\s*\([^)]+\)\s*\.map\s*\(/.test(text) || 
          /\.map\s*\([^)]+\)\s*\.filter\s*\(/.test(text)) {
        ctx.smells.push({
          type: 'INEFFICIENT_LOOP',
          severity: DebtSeverity.LOW,
          file: ctx.filePath,
          startLine,
          description: 'Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass.',
        });
      }
    }

    // ─── Sync I/O in Async Context ─────────────────────────────────────
    if (ctx.isAsync && (node.type === 'call_expression' || node.type === 'call')) {
      const syncPatterns = [
        /fs\.(?:readFileSync|writeFileSync|appendFileSync|readdirSync|statSync|existsSync)\s*\(/,
        /child_process\.(?:execSync|spawnSync)\s*\(/,
        /time\.sleep\s*\(/,  // Python
        /\.readFileSync\s*\(/,
      ];
      
      for (const pattern of syncPatterns) {
        if (pattern.test(text)) {
          ctx.smells.push({
            type: 'SYNC_IN_ASYNC',
            severity: DebtSeverity.HIGH,
            file: ctx.filePath,
            startLine,
            description: 'Synchronous operation in async context blocks event loop. Use async alternatives.',
          });
          break;
        }
      }
    }

    // ─── Missing Cache Invalidation ────────────────────────────────────
    if (ctx.isPython && (node.type === 'decorator' || node.type === 'decorated_definition')) {
      if (/@(?:cache|lru_cache)/.test(text)) {
        if (!text.includes('maxsize') && !text.includes('ttl') && !text.includes('expire')) {
          ctx.smells.push({
            type: 'MISSING_CACHE_INVALIDATION',
            severity: DebtSeverity.MEDIUM,
            file: ctx.filePath,
            startLine,
            description: 'Cache without maxsize/TTL can cause memory growth. Add maxsize or use @lru_cache(maxsize=N).',
          });
        }
      }
    }

    // React useMemo with empty deps array
    if (node.type === 'call_expression' && /useMemo\s*\([^,]+,\s*\[\s*\]\s*\)/.test(text)) {
      ctx.smells.push({
        type: 'MISSING_CACHE_INVALIDATION',
        severity: DebtSeverity.LOW,
        file: ctx.filePath,
        startLine,
        description: 'useMemo with empty deps array never updates. Consider if this is intentional.',
      });
    }
  }

  /**
   * Dependency and coupling issues detector (visitor pattern)
   * For Dependency & Coupling Agent
   */
  private detectDependencyIssuesVisitor(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const text = node.text;
    const startLine = node.startPosition.row + 1;

    // ─── Tight Coupling (Too many imports from single module) ──────────
    if (node.type === 'import_statement' || node.type === 'import_from_statement' ||
        node.type === 'import_declaration') {
      // Python: from module import a, b, c, d, e, f, g, h, i, j
      if (/from\s+\S+\s+import\s+(?:\w+\s*,\s*){9,}/.test(text)) {
        ctx.smells.push({
          type: 'TIGHT_COUPLING',
          severity: DebtSeverity.MEDIUM,
          file: ctx.filePath,
          startLine,
          description: 'Importing 10+ items from single module indicates tight coupling. Consider facade pattern.',
        });
      }
      
      // TypeScript/JavaScript: import { a, b, c, ... } with 10+ items
      if (/import\s*\{[^}]{150,}\}/.test(text)) {
        ctx.smells.push({
          type: 'TIGHT_COUPLING',
          severity: DebtSeverity.MEDIUM,
          file: ctx.filePath,
          startLine,
          description: 'Large destructured import indicates tight coupling. Consider grouping or facade pattern.',
        });
      }
    }

    // ─── Deprecated API Usage ──────────────────────────────────────────
    // React deprecated lifecycle methods
    if (node.type === 'method_definition' || node.type === 'function_definition') {
      const deprecatedReact = [
        'componentWillMount',
        'componentWillReceiveProps', 
        'componentWillUpdate',
        'UNSAFE_componentWillMount',
        'UNSAFE_componentWillReceiveProps',
        'UNSAFE_componentWillUpdate',
      ];
      
      for (const method of deprecatedReact) {
        if (text.includes(method)) {
          ctx.smells.push({
            type: 'DEPRECATED_API',
            severity: DebtSeverity.MEDIUM,
            file: ctx.filePath,
            startLine,
            description: `Deprecated React lifecycle method: ${method}. Use hooks or modern lifecycle methods.`,
          });
          break;
        }
      }
    }

    // Python @deprecated decorator or DeprecationWarning
    if ((node.type === 'decorator' && text.includes('deprecated')) ||
        (node.type === 'call' && text.includes('DeprecationWarning'))) {
      ctx.smells.push({
        type: 'DEPRECATED_API',
        severity: DebtSeverity.LOW,
        file: ctx.filePath,
        startLine,
        description: 'Using deprecated API. Check documentation for replacement.',
      });
    }
  }

  /**
   * Documentation issues detector (visitor pattern) - Enhanced
   * For Documentation & Knowledge Agent
   */
  private detectDocumentationIssuesVisitor(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const text = node.text;
    const startLine = node.startPosition.row + 1;
    const endLine = node.endPosition.row + 1;
    const lineCount = endLine - startLine;

    // Only check public/exported functions
    const isExported = ctx.content.slice(0, node.startIndex).includes('export') ||
                       text.startsWith('export ') ||
                       !text.startsWith('_');  // Python private convention
    
    const isFunctionNode = ['function_declaration', 'function_definition', 
                            'method_definition', 'arrow_function'].includes(node.type);

    if (isFunctionNode && isExported && lineCount >= 10) {
      // Check for JSDoc (TypeScript/JavaScript)
      if (!ctx.isPython) {
        const precedingContent = ctx.content.slice(Math.max(0, node.startIndex - 300), node.startIndex);
        const hasJsDoc = /\/\*\*[\s\S]*?\*\/\s*$/.test(precedingContent);
        
        if (!hasJsDoc) {
          ctx.smells.push({
            type: 'MISSING_JSDOC',
            severity: lineCount > 30 ? DebtSeverity.MEDIUM : DebtSeverity.LOW,
            file: ctx.filePath,
            startLine,
            description: `Exported function (${lineCount} lines) lacks JSDoc documentation. Add @param and @returns.`,
            metrics: { lines: lineCount },
          });
        }
      }
      
      // Check for docstring (Python)
      if (ctx.isPython) {
        const firstChild = node.children.find(c => c.type === 'block' || c.type === 'suite');
        const hasDocstring = firstChild && 
          (firstChild.text.startsWith('"""') || firstChild.text.startsWith("'''") ||
           firstChild.children[0]?.text?.startsWith('"""') || firstChild.children[0]?.text?.startsWith("'''"));
        
        if (!hasDocstring) {
          ctx.smells.push({
            type: 'MISSING_DOCSTRING',
            severity: lineCount > 30 ? DebtSeverity.MEDIUM : DebtSeverity.LOW,
            file: ctx.filePath,
            startLine,
            description: `Public function (${lineCount} lines) lacks docstring. Add Google-style or NumPy-style docstring.`,
            metrics: { lines: lineCount },
          });
        }
      }
    }

    // ─── Magic Numbers in Complex Logic ────────────────────────────────
    if (node.type === 'number' || node.type === 'integer' || node.type === 'float') {
      const numValue = parseFloat(node.text);
      
      // Skip acceptable magic numbers
      if (ACCEPTABLE_MAGIC_NUMBERS.has(numValue)) return;
      
      // Skip if in const/enum assignment
      const parent = node.parent;
      if (parent && (parent.type === 'variable_declarator' || parent.type === 'enum_assignment' ||
                     parent.type === 'assignment' && parent.text.includes('const'))) {
        return;
      }
      
      // Flag if used in conditional or arithmetic
      if (parent && (parent.type === 'binary_expression' || parent.type === 'comparison_operator' ||
                     parent.type === 'if_statement')) {
        ctx.smells.push({
          type: 'MAGIC_NUMBER',
          severity: DebtSeverity.LOW,
          file: ctx.filePath,
          startLine,
          description: `Magic number ${node.text} in logic. Extract to named constant for clarity.`,
        });
      }
    }
  }

  /**
   * Reliability issues detector (visitor pattern)
   */
  private detectReliabilityIssuesVisitor(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const startLine = node.startPosition.row + 1;

    // Silent Catch Detection
    if (node.type === 'catch_clause' || node.type === 'except_clause') {
      const catchBody = node.children.find(c => 
        c.type === 'statement_block' || c.type === 'block' || c.type === 'suite'
      );
      
      if (catchBody) {
        const bodyText = catchBody.text.trim();
        const isSilent = 
          bodyText === '{}' || 
          bodyText === '{ }' ||
          bodyText === 'pass' ||
          /^\{\s*(console\.(log|warn|error)\([^)]*\);?\s*)*\}$/.test(bodyText) ||
          /^\{\s*\/\/.*\s*\}$/.test(bodyText);

        if (isSilent) {
          ctx.smells.push({
            type: 'SILENT_CATCH',
            severity: DebtSeverity.HIGH,
            file: ctx.filePath,
            startLine,
            description: 'Silent catch block detected. Errors are swallowed without proper handling.',
          });
        }
      }
    }

    // Unhandled Promise Detection (async without try/catch)
    if (node.type === 'await_expression' && ctx.tryDepth === 0) {
      const awaitText = node.text;
      const hasCatch = awaitText.includes('.catch(');

      if (!hasCatch && ctx.currentFunction && !ctx.currentFunction.text.includes('try')) {
        // Check if this file should be suppressed (React Query, service layer, etc.)
        if (!this.shouldSuppressAsyncError(ctx.filePath, ctx.content)) {
          ctx.smells.push({
            type: 'UNHANDLED_PROMISE',
            severity: DebtSeverity.MEDIUM,
            file: ctx.filePath,
            startLine,
            description: 'Async operation without error handling. Add try/catch or .catch().',
          });
        }
      }
    }
  }

  /**
   * Dead code detector (visitor pattern)
   */
  private detectDeadCodeVisitor(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    if (this.isFunctionNode(node)) {
      const functionName = this.getFunctionName(node);
      if (functionName && functionName.startsWith('unused')) {
        const startLine = node.startPosition.row + 1;
        ctx.smells.push({
          type: 'DEAD_CODE',
          severity: DebtSeverity.LOW,
          file: ctx.filePath,
          startLine,
          description: `Potentially unused function: ${functionName}`,
        });
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // HELPER METHODS
  // ═══════════════════════════════════════════════════════════════

  private async identifyHotspots(files: string[]): Promise<any[]> {
    const hotspots = [];
    for (const file of files) {
      const churnScore = await calculateChurnScore(file);
      if (churnScore > 50) {
        hotspots.push({
          file,
          churnScore,
          commitCount: 0,
          lastModified: new Date().toISOString(),
          debtCount: 0,
        });
      }
    }
    return hotspots;
  }

  private getParserForFile(filePath: string): Parser | undefined {
    for (const config of this.configs) {
      if (config.extensions.some((ext) => filePath.endsWith(ext))) {
        return this.parsers.get(config.language);
      }
    }
    return undefined;
  }

  private isFunctionNode(node: Parser.SyntaxNode): boolean {
    return [
      'function_declaration',
      'method_definition',
      'arrow_function',
      'function_definition',
    ].includes(node.type);
  }

  private isLoopNode(node: Parser.SyntaxNode): boolean {
    return ['for_statement', 'while_statement', 'for_in_statement'].includes(node.type);
  }

  /**
   * Check if async error handling detection should be suppressed for this file
   * Suppresses false positives for React Query hooks, service layers, offline-first patterns
   */
  private shouldSuppressAsyncError(filePath: string, content: string): boolean {
    const normalizedPath = filePath.replace(/\\/g, '/');

    // Check React Query imports in file content
    for (const pattern of ASYNC_ERROR_SUPPRESSION.reactQueryImports) {
      if (pattern.test(content)) {
        return true;
      }
    }

    // Check if file is in service/API layer (throws by design)
    for (const pattern of ASYNC_ERROR_SUPPRESSION.serviceLayerPatterns) {
      if (pattern.test(normalizedPath)) {
        return true;
      }
    }

    // Check for offline-first patterns
    for (const pattern of ASYNC_ERROR_SUPPRESSION.offlineFirstPatterns) {
      if (pattern.test(normalizedPath) || pattern.test(content)) {
        return true;
      }
    }

    // Check for state management stores
    for (const pattern of ASYNC_ERROR_SUPPRESSION.storePatterns) {
      if (pattern.test(normalizedPath) || pattern.test(content)) {
        return true;
      }
    }

    return false;
  }

  /**
   * Check if file is an application entry point (API routes, middleware)
   * Debt in entry points is significantly more dangerous
   */
  private isEntryPointFile(filePath: string): boolean {
    const normalizedPath = filePath.replace(/\\/g, '/');
    return ENTRY_POINT_PATTERNS.some(pattern => normalizedPath.includes(pattern));
  }

  /**
   * Check if file is a React component
   */
  private isReactFile(filePath: string, content: string): boolean {
    if (!filePath.endsWith('.tsx') && !filePath.endsWith('.jsx')) {
      return false;
    }
    // Check for React imports or JSX usage
    return content.includes('import React') || 
           content.includes('from "react"') ||
           content.includes("from 'react'") ||
           content.includes('useState') ||
           content.includes('useEffect');
  }

  /**
   * Apply contextual severity escalation for entry points
   * Debt in routes/middleware is 2x more dangerous than utilities
   */
  private getContextualSeverity(baseSeverity: DebtSeverity, ctx: VisitorContext): DebtSeverity {
    if (!ctx.isEntryPoint) return baseSeverity;
    
    // Escalate severity for entry points
    switch (baseSeverity) {
      case DebtSeverity.LOW:
        return DebtSeverity.MEDIUM;
      case DebtSeverity.MEDIUM:
        return DebtSeverity.HIGH;
      case DebtSeverity.HIGH:
        return DebtSeverity.CRITICAL;
      default:
        return baseSeverity; // CRITICAL stays CRITICAL
    }
  }

  private getFunctionName(node: Parser.SyntaxNode): string | null {
    const text = node.text;
    const match = text.match(/function\s+(\w+)|(\w+)\s*\(/);
    return match ? (match[1] || match[2]) : null;
  }

  /**
   * File-level test coverage check (not AST-based)
   * Enhanced with coverage integration and test file discovery
   */
  private detectTestingIssues(
    filePath: string,
    smells: CodeSmell[],
    content: string
  ): void {
    // Skip test files themselves
    if (this.isTestFile(filePath)) {
      return;
    }

    const isSourceFile = 
      (filePath.includes('/src/') || filePath.includes('/lib/') || filePath.includes('/app/') ||
       filePath.includes('\\src\\') || filePath.includes('\\lib\\') || filePath.includes('\\app\\')) &&
      !filePath.includes('/types/') && !filePath.includes('/interfaces/') &&
      !filePath.includes('\\types\\') && !filePath.includes('\\interfaces\\');

    if (!isSourceFile) return;

    // ─────────────────────────────────────────────────────────────
    // 1. CHANGE-DRIVEN PRIORITIZATION (HIGH_RISK_UNTESTED)
    // High churn + low coverage = highest priority for new tests
    // ─────────────────────────────────────────────────────────────
    if (this.coverageReport) {
      const fileCoverage = getFileCoverage(this.coverageReport, filePath);
      
      // We'll use async churn check in the caller, but for now check coverage
      if (fileCoverage && fileCoverage.lineCoverage < 50) {
        // This will be escalated in the classifier if churn > 75
        smells.push({
          type: 'LOW_COVERAGE',
          severity: DebtSeverity.MEDIUM,
          file: filePath,
          startLine: 1,
          description: `File has only ${fileCoverage.lineCoverage}% line coverage (threshold: 50%). ` +
                       `Branch coverage: ${fileCoverage.branchCoverage}%.`,
          metrics: {
            lineCoverage: fileCoverage.lineCoverage,
            branchCoverage: fileCoverage.branchCoverage,
            functionCoverage: fileCoverage.functionCoverage,
          },
        });
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 2. UNTESTED PUBLIC EXPORTS
    // ─────────────────────────────────────────────────────────────
    const exportCount = (content.match(/export\s+(function|class|const|async\s+function)/g) || []).length;
    const defCount = (content.match(/^def\s+\w+/gm) || []).length;
    const publicSymbols = exportCount + defCount;

    if (publicSymbols >= 3) {
      // Check if there's a corresponding test file
      const hasTestFile = this.hasCorrespondingTestFile(filePath);
      
      if (!hasTestFile) {
        smells.push({
          type: 'MISSING_TEST_FILE',
          severity: DebtSeverity.MEDIUM,
          file: filePath,
          startLine: 1,
          description: `File has ${publicSymbols} public exports but no corresponding test file found.`,
          metrics: { publicSymbols },
        });
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 3. UNTESTED API ENDPOINTS
    // ─────────────────────────────────────────────────────────────
    const isPython = filePath.endsWith('.py');
    
    if (isPython) {
      // FastAPI routes
      const fastApiRoutes = content.match(/@app\.(get|post|put|delete|patch)\s*\(["']([^"']+)["']/g) || [];
      const flaskRoutes = content.match(/@\w+\.route\s*\(["']([^"']+)["']/g) || [];
      const endpoints = [...fastApiRoutes, ...flaskRoutes];
      
      for (const route of endpoints) {
        const pathMatch = route.match(/["']([^"']+)["']/);
        const routePath = pathMatch ? pathMatch[1] : 'unknown';
        
        if (!this.hasEndpointTest(filePath, routePath)) {
          smells.push({
            type: 'UNTESTED_ENDPOINT',
            severity: DebtSeverity.HIGH,
            file: filePath,
            startLine: this.findLineNumber(content, route),
            description: `API endpoint "${routePath}" has no corresponding test.`,
            metrics: { endpoint: routePath },
          });
        }
      }
    } else {
      // Express/Next.js routes
      const expressRoutes = content.match(/router\.(get|post|put|delete|patch)\s*\(["']([^"']+)["']/g) || [];
      const nextApiHandler = content.match(/export\s+(default\s+)?(?:async\s+)?function\s+\w*\s*\([^)]*(?:req|request)/g) || [];
      
      if (nextApiHandler.length > 0 && filePath.includes('/api/')) {
        const apiPath = this.extractApiPath(filePath);
        if (!this.hasEndpointTest(filePath, apiPath)) {
          smells.push({
            type: 'UNTESTED_ENDPOINT',
            severity: DebtSeverity.HIGH,
            file: filePath,
            startLine: 1,
            description: `Next.js API route "${apiPath}" has no corresponding test.`,
            metrics: { endpoint: apiPath },
          });
        }
      }
      
      for (const route of expressRoutes) {
        const pathMatch = route.match(/["']([^"']+)["']/);
        const routePath = pathMatch ? pathMatch[1] : 'unknown';
        
        if (!this.hasEndpointTest(filePath, routePath)) {
          smells.push({
            type: 'UNTESTED_ENDPOINT',
            severity: DebtSeverity.HIGH,
            file: filePath,
            startLine: this.findLineNumber(content, route),
            description: `Express endpoint "${routePath}" has no corresponding test.`,
            metrics: { endpoint: routePath },
          });
        }
      }
    }
  }

  /**
   * Detect untested decision points (CRITICAL_TESTING_GAP)
   * Called from function analysis when we have complexity metrics
   */
  private detectUntestedComplexity(
    node: Parser.SyntaxNode,
    ctx: VisitorContext,
    complexity: number
  ): void {
    // Only flag high-complexity functions
    if (complexity < 6) return;

    // Check if this function is covered
    if (!this.coverageReport) return;

    const fileCoverage = getFileCoverage(this.coverageReport, ctx.filePath);
    if (!fileCoverage) return;

    const startLine = node.startPosition.row + 1;
    const endLine = node.endPosition.row + 1;

    // Check if any lines in this function are uncovered
    const uncoveredInFunction = fileCoverage.uncoveredBranches.filter(
      line => line >= startLine && line <= endLine
    );

    // Also check uncovered lines
    const uncoveredLines = fileCoverage.uncoveredLines.filter(
      line => line >= startLine && line <= endLine
    );

    // If function has high complexity and significant uncovered code
    const functionLines = endLine - startLine + 1;
    const uncoveredRatio = uncoveredLines.length / functionLines;

    if (uncoveredRatio > 0.5 || uncoveredInFunction.length > 0) {
      const functionName = this.getFunctionName(node) || 'Anonymous';
      
      ctx.smells.push({
        type: 'CRITICAL_TESTING_GAP',
        severity: DebtSeverity.CRITICAL,
        file: ctx.filePath,
        startLine,
        endLine,
        description: `Function "${functionName}" has complexity ${complexity} but ` +
                     `${uncoveredInFunction.length} untested branches and ${uncoveredLines.length} uncovered lines. ` +
                     `High complexity + low coverage = regression risk.`,
        metrics: {
          complexity,
          uncoveredBranches: uncoveredInFunction.length,
          uncoveredLines: uncoveredLines.length,
          coverageRatio: Math.round((1 - uncoveredRatio) * 100),
        },
      });
    }
  }

  /**
   * Detect brittle code patterns (hard to test)
   */
  private detectBrittleCode(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const startLine = node.startPosition.row + 1;
    const text = node.text;

    // ─────────────────────────────────────────────────────────────
    // 1. HARD DEPENDENCIES (direct instantiation instead of DI)
    // ─────────────────────────────────────────────────────────────
    if (this.isFunctionNode(node)) {
      // Python: Check for direct class instantiation of known services
      if (ctx.isPython) {
        const directInstantiations = text.match(
          /\b(Database|Redis|HttpClient|ApiClient|S3Client|EmailService|PaymentService)\s*\(/g
        ) || [];
        
        if (directInstantiations.length > 0) {
          ctx.smells.push({
            type: 'HARD_DEPENDENCY',
            severity: DebtSeverity.MEDIUM,
            file: ctx.filePath,
            startLine,
            description: `Function directly instantiates ${directInstantiations.length} service(s): ` +
                         `${directInstantiations.join(', ').replace(/\(/g, '')}. ` +
                         `Consider dependency injection for testability.`,
            metrics: { hardDependencies: directInstantiations.length },
          });
        }
      } else {
        // JavaScript/TypeScript: new ClassName() for known patterns
        const directInstantiations = text.match(
          /new\s+(Database|Redis|HttpClient|ApiClient|S3Client|AxiosInstance|PrismaClient)\s*\(/g
        ) || [];
        
        if (directInstantiations.length > 0) {
          ctx.smells.push({
            type: 'HARD_DEPENDENCY',
            severity: DebtSeverity.MEDIUM,
            file: ctx.filePath,
            startLine,
            description: `Function directly instantiates ${directInstantiations.length} service(s). ` +
                         `Consider dependency injection for testability.`,
            metrics: { hardDependencies: directInstantiations.length },
          });
        }
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 2. GLOBAL STATE USAGE (reading from module-level state)
    // ─────────────────────────────────────────────────────────────
    if (this.isFunctionNode(node) && !text.includes('__init__') && !text.includes('constructor')) {
      // Python: reading from module-level variables (not parameters)
      if (ctx.isPython) {
        // Check for global keyword usage
        const globalUsage = text.match(/\bglobal\s+\w+/g) || [];
        
        if (globalUsage.length > 0) {
          ctx.smells.push({
            type: 'GLOBAL_STATE_DEPENDENCY',
            severity: DebtSeverity.HIGH,
            file: ctx.filePath,
            startLine,
            description: `Function uses 'global' keyword ${globalUsage.length} time(s). ` +
                         `Global state makes unit testing difficult. Consider passing state as parameters.`,
            metrics: { globalUsages: globalUsage.length },
          });
        }
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // TEST FILE DISCOVERY HELPERS
  // ═══════════════════════════════════════════════════════════════

  /**
   * Discover all test files in the project
   */
  private async discoverTestFiles(projectRoot: string): Promise<void> {
    const testPatterns = [
      '**/test_*.py',
      '**/*_test.py',
      '**/*.test.ts',
      '**/*.test.tsx',
      '**/*.test.js',
      '**/*.test.jsx',
      '**/*.spec.ts',
      '**/*.spec.tsx',
      '**/*.spec.js',
      '**/__tests__/**/*.ts',
      '**/__tests__/**/*.tsx',
      '**/__tests__/**/*.js',
      '**/tests/**/*.py',
    ];

    this.testFiles.clear();

    for (const pattern of testPatterns) {
      try {
        const matches = await glob(pattern, {
          cwd: projectRoot,
          ignore: ['**/node_modules/**', '**/.git/**'],
          absolute: true,
        });
        matches.forEach(f => this.testFiles.add(path.normalize(f).toLowerCase()));
      } catch {
        // Pattern didn't match
      }
    }
  }

  /**
   * Check if a file is a test file
   */
  private isTestFile(filePath: string): boolean {
    const normalizedPath = filePath.replace(/\\/g, '/').toLowerCase();
    return normalizedPath.includes('.test.') || 
           normalizedPath.includes('.spec.') ||
           normalizedPath.includes('__tests__') || 
           normalizedPath.includes('/tests/') ||
           normalizedPath.includes('test_') ||
           normalizedPath.includes('_test.');
  }

  /**
   * Check if a source file has a corresponding test file
   */
  private hasCorrespondingTestFile(filePath: string): boolean {
    const normalizedPath = path.normalize(filePath).toLowerCase();
    const basename = path.basename(normalizedPath);
    const nameWithoutExt = basename.replace(/\.[^.]+$/, '');

    // Look for common test file naming patterns
    const testPatterns = [
      `${nameWithoutExt}.test`,
      `${nameWithoutExt}.spec`,
      `test_${nameWithoutExt}`,
      `${nameWithoutExt}_test`,
    ];

    for (const testFile of this.testFiles) {
      for (const pattern of testPatterns) {
        if (testFile.includes(pattern)) {
          return true;
        }
      }
    }

    return false;
  }

  /**
   * Check if an endpoint has a corresponding test
   */
  private hasEndpointTest(filePath: string, routePath: string): boolean {
    // Normalize the route for matching
    const normalizedRoute = routePath
      .replace(/[{}]/g, '')  // Remove path params
      .replace(/\//g, '_')   // Replace slashes
      .toLowerCase();

    // Search test files for route references
    for (const testFile of this.testFiles) {
      try {
        if (!existsSync(testFile)) continue;
        
        const testContent = readFileSync(testFile, 'utf-8').toLowerCase();
        
        // Check if test file references this route
        if (testContent.includes(routePath.toLowerCase()) ||
            testContent.includes(normalizedRoute)) {
          return true;
        }
      } catch {
        // Can't read file, skip
      }
    }

    // Also check by source file proximity
    return this.hasCorrespondingTestFile(filePath);
  }

  /**
   * Extract API path from Next.js file path
   */
  private extractApiPath(filePath: string): string {
    const normalizedPath = filePath.replace(/\\/g, '/');
    const apiMatch = normalizedPath.match(/\/api\/(.+?)\.(ts|js|tsx|jsx)$/);
    if (apiMatch) {
      return `/api/${apiMatch[1]}`;
    }
    return '/api/unknown';
  }

  /**
   * Find line number of a string in content
   */
  private findLineNumber(content: string, searchStr: string): number {
    const index = content.indexOf(searchStr);
    if (index === -1) return 1;
    return content.substring(0, index).split('\n').length;
  }

  // ═══════════════════════════════════════════════════════════════
  // REACT-SPECIFIC DETECTORS
  // ═══════════════════════════════════════════════════════════════

  /**
   * Detect excessive React hooks in a single component function
   * Rule: > 5 useEffect hooks = REACTIVE_SPAGHETTI (component should be split)
   */
  private detectReactHookSpaghetti(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const functionText = node.text;
    const startLine = node.startPosition.row + 1;
    const functionName = this.getFunctionName(node) || 'Anonymous';

    // Count hooks within this function
    const useStateCount = (functionText.match(/useState\s*[<(]/g) || []).length;
    const useEffectCount = (functionText.match(/useEffect\s*\(/g) || []).length;
    const useCallbackCount = (functionText.match(/useCallback\s*\(/g) || []).length;
    const useMemoCount = (functionText.match(/useMemo\s*\(/g) || []).length;
    const useRefCount = (functionText.match(/useRef\s*[<(]/g) || []).length;
    const useContextCount = (functionText.match(/useContext\s*\(/g) || []).length;
    
    const totalHooks = useStateCount + useEffectCount + useCallbackCount + 
                       useMemoCount + useRefCount + useContextCount;

    // Flag excessive useEffect (> 5 = spaghetti)
    if (useEffectCount > 5) {
      ctx.smells.push({
        type: 'REACTIVE_SPAGHETTI',
        severity: DebtSeverity.HIGH,
        file: ctx.filePath,
        startLine,
        description: `Component "${functionName}" has ${useEffectCount} useEffect hooks. ` +
                     `This indicates the component should be split or logic moved to custom hooks. Max recommended: 5.`,
        metrics: { 
          useEffectCount, 
          useStateCount, 
          totalHooks,
        },
      });
    }

    // Flag excessive useState (> 7 = state bloat)
    if (useStateCount > 7) {
      ctx.smells.push({
        type: 'STATE_BLOAT',
        severity: DebtSeverity.MEDIUM,
        file: ctx.filePath,
        startLine,
        description: `Component "${functionName}" has ${useStateCount} useState calls. ` +
                     `Consider using useReducer or splitting into smaller components. Max recommended: 7.`,
        metrics: { 
          useStateCount,
          totalHooks,
        },
      });
    }

    // Flag component with too many hooks total (> 15 = needs refactoring)
    if (totalHooks > 15) {
      ctx.smells.push({
        type: 'HOOK_OVERLOAD',
        severity: DebtSeverity.MEDIUM,
        file: ctx.filePath,
        startLine,
        description: `Component "${functionName}" uses ${totalHooks} React hooks total. ` +
                     `Extract logic into custom hooks or split the component.`,
        metrics: {
          totalHooks,
          useStateCount,
          useEffectCount,
          useCallbackCount,
          useMemoCount,
        },
      });
    }
  }

  /**
   * File-level React state management analysis
   * Detects patterns that indicate state management issues
   */
  private detectReactStateManagementIssues(
    filePath: string,
    smells: CodeSmell[],
    content: string
  ): void {
    // Skip non-component files
    if (filePath.includes('.test.') || filePath.includes('.spec.') ||
        filePath.includes('/hooks/') || filePath.includes('/utils/')) {
      return;
    }

    // Detect prop drilling (excessive props passing)
    const propsDestructuring = content.match(/\{([^}]{100,})\}\s*=\s*props/g);
    if (propsDestructuring && propsDestructuring.length > 0) {
      const propCount = propsDestructuring[0].split(',').length;
      if (propCount > 10) {
        smells.push({
          type: 'PROP_DRILLING',
          severity: DebtSeverity.MEDIUM,
          file: filePath,
          startLine: 1,
          description: `Component receives ${propCount}+ props. Consider using Context or a state management library.`,
        });
      }
    }

    // Detect inline event handlers (performance issue)
    const inlineHandlers = content.match(/on\w+\s*=\s*\{\s*\([^)]*\)\s*=>/g) || [];
    if (inlineHandlers.length > 5) {
      smells.push({
        type: 'INLINE_HANDLERS',
        severity: DebtSeverity.LOW,
        file: filePath,
        startLine: 1,
        description: `Found ${inlineHandlers.length} inline arrow functions in event handlers. ` +
                     `These create new references on each render. Use useCallback for optimization.`,
      });
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // MULTI-TENANT ARCHITECTURE DETECTORS
  // Based on real-world patterns from tenant_context.py analysis
  // ═══════════════════════════════════════════════════════════════

  /**
   * Detect global mutable state that could cause race conditions
   * in async/middleware contexts (Critical for multi-tenant apps)
   * 
   * Pattern: _tenant_config_cache = {} at module level
   * Risk: Concurrent requests modifying shared state
   */
  private detectGlobalMutableState(
    filePath: string,
    smells: CodeSmell[],
    content: string,
    isPython: boolean
  ): void {
    // Skip test files
    if (filePath.includes('.test.') || filePath.includes('.spec.') ||
        filePath.includes('__tests__')) {
      return;
    }

    const lines = content.split('\n');
    const patterns = isPython ? GLOBAL_MUTABLE_PATTERNS.python : GLOBAL_MUTABLE_PATTERNS.typescript;
    
    // Check if this file uses async functions (making global state more dangerous)
    const hasAsyncCode = isPython 
      ? content.includes('async def') || content.includes('await ')
      : content.includes('async ') || content.includes('await ');
    
    // Check if middleware file (even more critical)
    const isMiddlewareContext = this.isMiddlewareFile(filePath);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      for (const pattern of patterns) {
        if (pattern.test(line)) {
          // Extract variable name for better message
          const varMatch = line.match(/([A-Za-z_][A-Za-z0-9_]*)\s*=\s*[\[\{]/);
          const varName = varMatch ? varMatch[1] : 'variable';
          
          // Escalate severity if async or middleware context
          let severity = DebtSeverity.MEDIUM;
          let riskNote = '';
          
          if (hasAsyncCode && isMiddlewareContext) {
            severity = DebtSeverity.CRITICAL;
            riskNote = ' [CRITICAL: async middleware context - high race condition risk]';
          } else if (hasAsyncCode) {
            severity = DebtSeverity.HIGH;
            riskNote = ' [async context - race condition risk]';
          } else if (isMiddlewareContext) {
            severity = DebtSeverity.HIGH;
            riskNote = ' [middleware context - concurrent request risk]';
          }

          smells.push({
            type: 'GLOBAL_MUTABLE_STATE',
            severity,
            file: filePath,
            startLine: i + 1,
            description: `Global mutable ${varName} detected.${riskNote} ` +
                         `Use thread-safe caching (e.g., cachetools.TTLCache with lock) or request-scoped state.`,
          });
          break; // One match per line is enough
        }
      }
    }

    // Also detect lru_cache combined with global state (common anti-pattern)
    if (isPython && content.includes('@lru_cache') && hasAsyncCode) {
      const lruLine = lines.findIndex(l => l.includes('@lru_cache'));
      if (lruLine >= 0) {
        smells.push({
          type: 'ASYNC_CACHE_ANTIPATTERN',
          severity: DebtSeverity.HIGH,
          file: filePath,
          startLine: lruLine + 1,
          description: `@lru_cache used in async context. lru_cache is not async-aware and may cause ` +
                       `race conditions. Consider async-lru or cachetools with proper locking.`,
        });
      }
    }
  }

  /**
   * Detect database session/connection creation inside middleware
   * 
   * Pattern: SessionLocal() or db.query() inside /middleware/ files
   * Risk: Middleware should be "thin" - DB access here can cause
   *       connection pool exhaustion under high load
   */
  private detectMiddlewareDbAccess(
    filePath: string,
    smells: CodeSmell[],
    content: string
  ): void {
    const lines = content.split('\n');
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      for (const pattern of DB_SESSION_PATTERNS) {
        if (pattern.test(line)) {
          smells.push({
            type: 'MIDDLEWARE_DB_ACCESS',
            severity: DebtSeverity.HIGH,
            file: filePath,
            startLine: i + 1,
            description: `Database session/connection in middleware detected. ` +
                         `Middleware should be "thin" - move DB access to service layer. ` +
                         `Risk: Connection pool exhaustion under high load.`,
          });
          break;
        }
      }
    }

    // Check for database imports in middleware (architectural smell)
    const dbImportPatterns = [
      /from\s+.*database.*import/i,
      /from\s+.*models.*import/i,
      /import.*Session.*from/i,
      /import.*prisma/i,
    ];

    for (let i = 0; i < Math.min(50, lines.length); i++) { // Check first 50 lines (import area)
      const line = lines[i];
      for (const pattern of dbImportPatterns) {
        if (pattern.test(line)) {
          smells.push({
            type: 'LEAKY_ABSTRACTION',
            severity: DebtSeverity.MEDIUM,
            file: filePath,
            startLine: i + 1,
            description: `Database module imported in middleware. ` +
                         `Consider injecting DB access through dependency injection or service layer.`,
          });
          break;
        }
      }
    }
  }

  /**
   * Detect string normalization on security-sensitive identifiers
   * 
   * Pattern: tenant_name.upper() or user_id.lower()
   * Risk: Database collation may handle case differently than code,
   *       leading to "tenant shadowing" or incorrect authorization
   */
  private detectTenantNormalizationRisk(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    // Only check call expressions like .upper(), .lower(), .strip()
    if (node.type !== 'call_expression' && node.type !== 'call') {
      return;
    }

    const text = node.text;
    const startLine = node.startPosition.row + 1;
    
    // Check for string normalization methods
    const normalizationMethods = ['.upper()', '.lower()', '.strip()', '.trim()', 
                                   '.toUpperCase()', '.toLowerCase()'];
    
    const hasNormalization = normalizationMethods.some(m => text.includes(m));
    if (!hasNormalization) return;

    // Check if the variable name contains security-sensitive keywords
    const lowerText = text.toLowerCase();
    const hasSensitiveIdentifier = SECURITY_IDENTIFIER_KEYWORDS.some(keyword => 
      lowerText.includes(keyword)
    );

    if (hasSensitiveIdentifier) {
      // Extract the identifier being normalized for the message
      const identifierMatch = text.match(/([a-zA-Z_][a-zA-Z0-9_]*)\s*\.\s*(?:upper|lower|strip|trim|toUpperCase|toLowerCase)/);
      const identifier = identifierMatch ? identifierMatch[1] : 'identifier';
      
      ctx.smells.push({
        type: 'TENANT_NORMALIZATION_RISK',
        severity: DebtSeverity.HIGH,
        file: ctx.filePath,
        startLine,
        description: `String normalization on security identifier "${identifier}" detected. ` +
                     `If database collation differs from code (e.g., case-insensitive DB), ` +
                     `this could cause tenant shadowing or authorization bypass. ` +
                     `Ensure consistent normalization at data entry or use case-insensitive DB lookups.`,
      });
    }
  }

  /**
   * Check if file is in a middleware directory
   */
  private isMiddlewareFile(filePath: string): boolean {
    const normalizedPath = filePath.replace(/\\/g, '/').toLowerCase();
    return normalizedPath.includes('/middleware/') || 
           normalizedPath.includes('_middleware') ||
           normalizedPath.includes('middleware.ts') ||
           normalizedPath.includes('middleware.py') ||
           normalizedPath.includes('middleware.js');
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHEMA STANDARDIZATION AGENT
  // Detects vocabulary debt across SQL, Python, TypeScript layers
  // ═══════════════════════════════════════════════════════════════════════════

  /**
   * Known vocabulary mappings for entity standardization
   * Maps legacy/variant terms to canonical standard terms
   * 
   * These should be EXACT matches for table names, or word-boundary matches for types
   */
  private readonly VOCABULARY_STANDARDS: Record<string, string> = {
    // Asset-related - Only flag if the ENTIRE entity name is legacy
    'machinery': 'assets',
    'machineries': 'assets',
    // Work order related - Singular form is legacy, plural is standard
    'work_order': 'work_orders',  // Only for table names
    'workorder': 'work_orders',
    'workorders': 'work_orders',
    // These are too common and cause false positives, removing:
    // 'equipment': 'assets',  // "EquipmentSummary" is valid
    // 'unit': 'assets',       // "Subunit" is valid
    // 'machine': 'assets',    // "MachineState" is valid
    // 'maint': 'maintenance_logs',  // "Maintenance" is valid
    // 'emp': 'users',         // "Employee" is valid
    // 'employee': 'users',    // Valid term
    // 'staff': 'users',       // Valid term
    // 'worker': 'users',      // Valid term (WorkerPool)
    // 'loc': 'locations',     // "Local" is valid
    // 'site': 'locations',    // "Website" is valid
    // 'facility': 'locations',// Valid term
    // 'part': 'parts',        // "PartNumber" is valid
    // 'spare': 'parts',       // Valid term
    // 'component': 'parts',   // "ComponentTree" is valid
    // 'item': 'parts',        // "MenuItem" is valid
  };

  /**
   * Abbreviation patterns that indicate truncated names (for table/column names only)
   */
  private readonly TRUNCATED_PATTERNS = [
    /^wo$/i, /^emp$/i, /^loc$/i, /^maint$/i, /^equip$/i, /^inv$/i,
    /^dept$/i, /^org$/i, /^msg$/i, /^usr$/i, /^grp$/i, /^cfg$/i,
  ];

  /**
   * Detect schema issues in SQLAlchemy models, Pydantic schemas, and TypeScript interfaces
   */
  private detectSchemaIssuesVisitor(node: Parser.SyntaxNode, ctx: VisitorContext): void {
    const startLine = node.startPosition.row + 1;

    // ─── Python __tablename__ Analysis ─────────────────────────────────
    if (ctx.isPython && node.type === 'assignment') {
      const text = node.text;
      
      // Check for __tablename__ = "something"
      if (text.includes('__tablename__')) {
        const match = text.match(/__tablename__\s*=\s*["']([^"']+)["']/);
        if (match) {
          const tableName = match[1];
          
          // Check for missing pluralization
          if (!this.isPlural(tableName)) {
            ctx.smells.push({
              type: 'MISSING_PLURALIZATION',
              severity: DebtSeverity.MEDIUM,
              file: ctx.filePath,
              startLine,
              description: `Table name "${tableName}" is not pluralized. Use plural form (e.g., "${tableName}s" or "${this.pluralize(tableName)}") for consistency.`,
              metrics: { tableName, suggestedName: this.pluralize(tableName) },
            });
          }

          // Check for vocabulary debt (legacy terms)
          const lowerName = tableName.toLowerCase();
          for (const [legacy, standard] of Object.entries(this.VOCABULARY_STANDARDS)) {
            if (lowerName === legacy || lowerName === legacy + 's') {
              ctx.smells.push({
                type: 'VOCABULARY_DEBT',
                severity: DebtSeverity.HIGH,
                file: ctx.filePath,
                startLine,
                description: `Legacy table name "${tableName}" detected. Standardize to "${standard}" across all layers (SQL, Python, TypeScript).`,
                metrics: { legacyTerm: tableName, standardTerm: standard },
              });
              break;
            }
          }

          // Check for truncated names
          for (const pattern of this.TRUNCATED_PATTERNS) {
            if (pattern.test(tableName)) {
              ctx.smells.push({
                type: 'TRUNCATED_NAME',
                severity: DebtSeverity.MEDIUM,
                file: ctx.filePath,
                startLine,
                description: `Truncated table name "${tableName}" detected. Use full, descriptive names for clarity.`,
                metrics: { truncatedName: tableName },
              });
              break;
            }
          }
        }
      }
    }

    // ─── TypeScript Interface Analysis ─────────────────────────────────
    if ((ctx.isReactComponent || ctx.filePath.endsWith('.ts') || ctx.filePath.endsWith('.tsx')) &&
        (node.type === 'interface_declaration' || node.type === 'type_alias_declaration')) {
      const nameNode = node.children.find(c => c.type === 'type_identifier');
      if (nameNode) {
        const typeName = nameNode.text;

        // Check for vocabulary debt in TypeScript types
        // Only flag if the legacy term appears as a WORD BOUNDARY (start of word or after capital)
        for (const [legacy, standard] of Object.entries(this.VOCABULARY_STANDARDS)) {
          // Skip short terms that cause too many false positives
          if (legacy.length < 5) continue;
          
          // Check if type name STARTS with the legacy term or contains it as a distinct word
          // e.g., "MachineryList" → yes, "EquipmentSummary" → yes, but "Subunit" → no
          const wordBoundaryPattern = new RegExp(`(^|[A-Z])${legacy}`, 'i');
          if (wordBoundaryPattern.test(typeName)) {
            const standardCapitalized = this.capitalize(standard.replace(/_/g, ''));
            ctx.smells.push({
              type: 'VOCABULARY_DEBT',
              severity: DebtSeverity.MEDIUM,
              file: ctx.filePath,
              startLine,
              description: `TypeScript type "${typeName}" uses legacy term "${legacy}". ` +
                           `Consider standardizing to "${standardCapitalized}" to match database schema.`,
              metrics: { 
                legacyTerm: typeName, 
                suggestedTerm: typeName.replace(new RegExp(legacy, 'i'), standardCapitalized.slice(0, -1)),
              },
            });
            break;
          }
        }

        // Check for casing violations (should be PascalCase for types)
        if (/^[a-z]/.test(typeName) || typeName.includes('_')) {
          ctx.smells.push({
            type: 'CASING_VIOLATION',
            severity: DebtSeverity.LOW,
            file: ctx.filePath,
            startLine,
            description: `TypeScript type "${typeName}" violates PascalCase convention. ` +
                         `Use "${this.toPascalCase(typeName)}" instead.`,
            metrics: { original: typeName, suggested: this.toPascalCase(typeName) },
          });
        }
      }
    }

    // ─── Property Name Casing Analysis ─────────────────────────────────
    // Only flag properties in component/hook files, not in API response types
    // API response types often mirror database schema (snake_case) intentionally
    if (node.type === 'property_signature' || node.type === 'public_field_definition') {
      const propNode = node.children.find(c => 
        c.type === 'property_identifier' || c.type === 'identifier'
      );
      if (propNode) {
        const propName = propNode.text;
        
        // TypeScript properties should be camelCase
        // BUT: Skip files that are likely API types/schemas (they often match DB schema)
        if (ctx.filePath.endsWith('.ts') || ctx.filePath.endsWith('.tsx')) {
          // Normalize path for matching
          const normalizedPath = ctx.filePath.replace(/\\/g, '/').toLowerCase();
          
          // Skip casing checks in type definition files and API response files
          const isTypeFile = normalizedPath.includes('/types/') ||    // /types/ folder
                            normalizedPath.includes('/schemas/') ||    // /schemas/ folder  
                            normalizedPath.includes('/api/') ||        // /api/ folder
                            normalizedPath.endsWith('.types.ts') ||    // *.types.ts files
                            normalizedPath.endsWith('.types.tsx') ||   // *.types.tsx files
                            normalizedPath.endsWith('.d.ts') ||        // *.d.ts files
                            normalizedPath.includes('api.ts') ||       // *Api.ts files
                            normalizedPath.includes('api.tsx');        // *Api.tsx files
          
          if (!isTypeFile && propName.includes('_') && !propName.startsWith('_')) {
            ctx.smells.push({
              type: 'CASING_VIOLATION',
              severity: DebtSeverity.LOW,
              file: ctx.filePath,
              startLine,
              description: `Property "${propName}" uses snake_case. ` +
                           `Use camelCase "${this.toCamelCase(propName)}" in TypeScript.`,
              metrics: { original: propName, suggested: this.toCamelCase(propName) },
            });
          }
        }
      }
    }

    // ─── Foreign Key Naming Analysis ─────────────────────────────────────
    if (ctx.isPython && node.type === 'call') {
      const text = node.text;
      
      // Check for ForeignKey("legacy_table.id") pattern
      if (text.includes('ForeignKey')) {
        const fkMatch = text.match(/ForeignKey\s*\(\s*["']([^"']+)["']/);
        if (fkMatch) {
          const fkReference = fkMatch[1];
          const tableName = fkReference.split('.')[0];
          
          // Check if FK references a legacy table name
          const lowerTable = tableName.toLowerCase();
          for (const [legacy, standard] of Object.entries(this.VOCABULARY_STANDARDS)) {
            if (lowerTable === legacy || lowerTable === legacy + 's') {
              ctx.smells.push({
                type: 'ORPHANED_FOREIGN_KEY',
                severity: DebtSeverity.HIGH,
                file: ctx.filePath,
                startLine,
                description: `Foreign key references legacy table "${tableName}". ` +
                             `Update to reference "${standard}" after schema migration.`,
                metrics: { legacyTable: tableName, standardTable: standard },
              });
              break;
            }
          }
        }
      }

      // Check for Column with name= that uses legacy terms
      if (text.includes('Column') && text.includes('_id')) {
        const columnMatch = text.match(/([a-z_]+_id)/);
        if (columnMatch) {
          const columnName = columnMatch[1];
          const entityPart = columnName.replace('_id', '');
          
          for (const [legacy, standard] of Object.entries(this.VOCABULARY_STANDARDS)) {
            if (entityPart === legacy) {
              const singularStandard = standard.endsWith('s') ? standard.slice(0, -1) : standard;
              ctx.smells.push({
                type: 'VOCABULARY_DEBT',
                severity: DebtSeverity.MEDIUM,
                file: ctx.filePath,
                startLine,
                description: `Column "${columnName}" uses legacy term. ` +
                             `Rename to "${singularStandard}_id" for consistency.`,
                metrics: { legacyColumn: columnName, standardColumn: `${singularStandard}_id` },
              });
              break;
            }
          }
        }
      }
    }

    // ─── Inconsistent Schema Detection (Cross-file) ─────────────────────
    // Note: Full cross-file analysis requires aggregation in classifier
    // Here we flag potential inconsistencies within single files
    if (ctx.isPython && node.type === 'class_definition') {
      const className = node.children.find(c => c.type === 'identifier')?.text || '';
      
      // Check if class has __tablename__ that doesn't match class name
      const tableAssign = node.text.match(/__tablename__\s*=\s*["']([^"']+)["']/);
      if (tableAssign) {
        const tableName = tableAssign[1];
        const expectedClassName = this.tableNameToClassName(tableName);
        
        if (className !== expectedClassName && className !== expectedClassName + 'Model') {
          ctx.smells.push({
            type: 'INCONSISTENT_SCHEMA',
            severity: DebtSeverity.MEDIUM,
            file: ctx.filePath,
            startLine,
            description: `Class "${className}" doesn't match table name "${tableName}". ` +
                         `Expected class name: "${expectedClassName}" for consistency.`,
            metrics: { className, tableName, expectedClassName },
          });
        }
      }
    }
  }

  // ─── Schema Utilities ────────────────────────────────────────────────

  /**
   * Check if a word is pluralized (simple heuristic)
   */
  private isPlural(word: string): boolean {
    // Common pluralization patterns
    if (word.endsWith('ies')) return true; // categories, histories
    if (word.endsWith('es') && !word.endsWith('ises') && !word.endsWith('oses')) return true; // boxes, statuses
    if (word.endsWith('s') && !word.endsWith('ss') && !word.endsWith('us')) return true; // users, assets
    if (word.endsWith('data') || word.endsWith('info')) return true; // metadata, info (uncountable)
    return false;
  }

  /**
   * Simple pluralization (for suggestions)
   */
  private pluralize(word: string): string {
    if (this.isPlural(word)) return word;
    if (word.endsWith('y') && !/[aeiou]y$/i.test(word)) {
      return word.slice(0, -1) + 'ies';
    }
    if (word.endsWith('s') || word.endsWith('x') || word.endsWith('ch') || word.endsWith('sh')) {
      return word + 'es';
    }
    return word + 's';
  }

  /**
   * Convert table_name to ClassName
   */
  private tableNameToClassName(tableName: string): string {
    // Convert plural to singular for class name
    let singular = tableName;
    if (tableName.endsWith('ies')) {
      singular = tableName.slice(0, -3) + 'y';
    } else if (tableName.endsWith('es') && (tableName.endsWith('xes') || tableName.endsWith('shes') || tableName.endsWith('ches'))) {
      singular = tableName.slice(0, -2);
    } else if (tableName.endsWith('s') && !tableName.endsWith('ss')) {
      singular = tableName.slice(0, -1);
    }
    
    // Convert to PascalCase
    return singular
      .split('_')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join('');
  }

  /**
   * Convert to PascalCase
   */
  private toPascalCase(str: string): string {
    return str
      .split(/[_\s-]+/)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join('');
  }

  /**
   * Convert to camelCase
   */
  private toCamelCase(str: string): string {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }

  /**
   * Capitalize first letter
   */
  private capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}
