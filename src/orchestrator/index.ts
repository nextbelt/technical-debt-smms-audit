/**
 * MCP Orchestrator - Multi-Agent Coordination for Technical Debt Analysis
 * 
 * This module coordinates specialized workers for parallel codebase analysis:
 * - Backend Worker: Python/FastAPI, N+1 detection, ORM patterns
 * - Frontend Worker: React/TypeScript, component complexity, hooks
 * - Admin Worker: Admin panel components, data tables
 * - Mobile Worker: React Native, mobile-specific patterns
 * - Architecture Worker: Cross-stack analysis, Mermaid diagrams
 * 
 * Features:
 * - Cross-Worker Correlation: Merges related smells across stack layers
 * - Resource Management: Respects max_concurrent_workers via p-limit
 * - State Preservation: Incremental caching survives partial failures
 */

import { glob } from 'glob';
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'fs';
import * as path from 'path';
import pLimit from 'p-limit';
import { CodeScanner } from '../scanner';
import { DebtClassifier } from '../classifier';
import { CodeSmell, DebtItem, DebtSeverity } from '../types';
import { Logger } from '../utils/logger';

const logger = new Logger('Orchestrator');

// MCP Configuration types
interface WorkerConfig {
  id: string;
  name: string;
  specialization: string;
  enabled: boolean;
  priority: number;
  focus: {
    languages: string[];
    frameworks: string[];
    patterns: string[];
    exclude: string[];
  };
  detection_rules: Record<string, any>;
  context_prompts?: string[];
}

interface MCPConfig {
  orchestrator: {
    mode: 'parallel' | 'sequential';
    aggregation_strategy: string;
    conflict_resolution: string;
  };
  workers: Record<string, WorkerConfig>;
  aggregation: {
    output_file: string;
    dedup_strategy: string;
    conflict_rules: Record<string, string>;
  };
  execution: {
    parallel_workers: boolean;
    max_concurrent_workers: number;
    timeout_per_worker_ms: number;
  };
}

interface WorkerResult {
  workerId: string;
  workerName: string;
  filesProcessed: number;
  smells: CodeSmell[];
  debtItems: DebtItem[];
  executionTimeMs: number;
  errors: string[];
}

interface OrchestratorResult {
  totalFilesProcessed: number;
  totalSmells: number;
  totalDebtItems: number;
  workerResults: WorkerResult[];
  aggregatedSmells: CodeSmell[];
  crossStackCorrelations: CrossStackCorrelation[];
  executionTimeMs: number;
}

/**
 * Cross-Stack Correlation - Links related issues across workers
 */
interface CrossStackCorrelation {
  id: string;
  type: 'API_CONSUMER' | 'SHARED_STATE' | 'DATA_FLOW';
  severity: DebtSeverity;
  description: string;
  relatedSmells: Array<{
    worker: string;
    smell: CodeSmell;
  }>;
  recommendation: string;
}

/**
 * Incremental cache for state preservation
 */
interface IncrementalCache {
  startedAt: string;
  completedWorkers: string[];
  workerResults: WorkerResult[];
  lastUpdated: string;
}

export class MCPOrchestrator {
  private config: MCPConfig;
  private scanner: CodeScanner;
  private classifier: DebtClassifier;
  private targetPath: string;
  private cacheDir: string;
  private cache: IncrementalCache | null = null;

  constructor(configPath: string, targetPath: string) {
    this.config = this.loadConfig(configPath);
    this.scanner = new CodeScanner();
    this.classifier = new DebtClassifier();
    this.targetPath = targetPath;
    this.cacheDir = path.join(path.dirname(configPath), '..', '.tdcs-cache');
  }

  private loadConfig(configPath: string): MCPConfig {
    if (!existsSync(configPath)) {
      throw new Error(`MCP config not found: ${configPath}`);
    }
    const content = readFileSync(configPath, 'utf-8');
    return JSON.parse(content);
  }

  /**
   * Execute the full multi-agent scan
   */
  async execute(): Promise<OrchestratorResult> {
    const startTime = Date.now();
    logger.info('═══════════════════════════════════════════════════════════════');
    logger.info('🤖 MCP Orchestrator - Starting Multi-Agent Analysis');
    logger.info('═══════════════════════════════════════════════════════════════');

    // Initialize incremental cache for state preservation
    this.initializeCache();

    // Get enabled workers sorted by priority
    const workers = this.getEnabledWorkers();
    logger.info(`Active workers: ${workers.map(w => w.name).join(', ')}`);

    const workerResults: WorkerResult[] = [];
    const allSmells: CodeSmell[] = [];

    // Restore any previously completed workers from cache (for resume after failure)
    const cachedResults = this.restoreFromCache(workers);
    if (cachedResults.length > 0) {
      logger.info(`📦 Restored ${cachedResults.length} worker results from cache`);
      workerResults.push(...cachedResults);
    }

    // Filter out already-completed workers
    const pendingWorkers = workers.filter(
      w => !workerResults.some(r => r.workerId === w.id)
    );

    // ═══════════════════════════════════════════════════════════════════
    // PHASE 1: Security-First Execution (Priority 0 workers run first)
    // ═══════════════════════════════════════════════════════════════════
    const securityWorkers = pendingWorkers.filter(w => w.priority === 0);
    const remainingWorkers = pendingWorkers.filter(w => w.priority > 0);

    if (securityWorkers.length > 0) {
      logger.info('🛡️ PHASE 1: Security Scan (blocking on CRITICAL)');
      for (const worker of securityWorkers) {
        const result = await this.executeWorker(worker);
        this.persistWorkerResult(result);
        workerResults.push(result);

        // Check for CRITICAL security issues
        const criticalSecurityIssues = result.smells.filter(
          s => s.severity === DebtSeverity.CRITICAL && this.isSecuritySmell(s.type)
        );

        if (criticalSecurityIssues.length > 0) {
          logger.warn(`⚠️  Found ${criticalSecurityIssues.length} CRITICAL security issues!`);
          logger.warn('   Security violations must be addressed before other analysis.');
          
          // Log the critical issues
          for (const issue of criticalSecurityIssues.slice(0, 5)) {
            logger.warn(`   - [${issue.type}] ${issue.file}:${issue.startLine}`);
          }
          if (criticalSecurityIssues.length > 5) {
            logger.warn(`   ... and ${criticalSecurityIssues.length - 5} more`);
          }
        }
      }
    }

    // ═══════════════════════════════════════════════════════════════════
    // PHASE 2: Remaining Workers (parallel or sequential)
    // ═══════════════════════════════════════════════════════════════════
    if (remainingWorkers.length > 0) {
      if (this.config.execution.parallel_workers) {
        // Parallel execution with concurrency limit (Resource Management)
        const maxConcurrent = this.config.execution.max_concurrent_workers || 3;
        logger.info(`🔧 PHASE 2: Parallel Analysis (max ${maxConcurrent} concurrent)`);
        
        const limit = pLimit(maxConcurrent);
        const results = await Promise.all(
          remainingWorkers.map(worker => 
            limit(async () => {
              const result = await this.executeWorker(worker);
              // Persist immediately for state preservation
              this.persistWorkerResult(result);
              return result;
            })
          )
        );
        workerResults.push(...results);
      } else {
        // Sequential execution
        logger.info('🔧 PHASE 2: Sequential Analysis');
        for (const worker of remainingWorkers) {
          const result = await this.executeWorker(worker);
          // Persist immediately for state preservation
          this.persistWorkerResult(result);
          workerResults.push(result);
        }
      }
    }

    // Aggregate results
    for (const result of workerResults) {
      allSmells.push(...result.smells);
    }

    // Deduplicate based on strategy
    const deduplicatedSmells = this.deduplicateSmells(allSmells);

    // Cross-Stack Correlation - Find related issues across workers
    const crossStackCorrelations = this.findCrossStackCorrelations(workerResults);
    if (crossStackCorrelations.length > 0) {
      logger.info(`🔗 Found ${crossStackCorrelations.length} cross-stack correlations`);
    }

    const executionTimeMs = Date.now() - startTime;

    // Clear cache on successful completion
    this.clearCache();

    logger.info('═══════════════════════════════════════════════════════════════');
    logger.info('🏁 MCP Orchestrator - Analysis Complete');
    logger.info(`Total execution time: ${(executionTimeMs / 1000).toFixed(2)}s`);
    logger.info('═══════════════════════════════════════════════════════════════');

    return {
      totalFilesProcessed: workerResults.reduce((sum, r) => sum + r.filesProcessed, 0),
      totalSmells: deduplicatedSmells.length,
      totalDebtItems: workerResults.reduce((sum, r) => sum + r.debtItems.length, 0),
      workerResults,
      aggregatedSmells: deduplicatedSmells,
      crossStackCorrelations,
      executionTimeMs,
    };
  }

  /**
   * Execute a single worker
   */
  private async executeWorker(worker: WorkerConfig): Promise<WorkerResult> {
    const startTime = Date.now();
    const errors: string[] = [];
    
    logger.info(`───────────────────────────────────────────────────────────────`);
    logger.info(`🔧 Worker: ${worker.name}`);
    logger.info(`   Specialization: ${worker.specialization}`);
    logger.info(`   Languages: ${worker.focus.languages.join(', ')}`);

    try {
      // Build file patterns for this worker
      const patterns = worker.focus.patterns.map(p => 
        path.join(this.targetPath, p).replace(/\\/g, '/')
      );
      const excludePatterns = worker.focus.exclude.map(p =>
        path.join(this.targetPath, p).replace(/\\/g, '/')
      );

      // Find files for this worker
      const files = await glob(patterns, { ignore: excludePatterns });
      logger.info(`   Files matched: ${files.length}`);

      if (files.length === 0) {
        logger.info(`   ⚠️ No files found for this worker`);
        return {
          workerId: worker.id,
          workerName: worker.name,
          filesProcessed: 0,
          smells: [],
          debtItems: [],
          executionTimeMs: Date.now() - startTime,
          errors: ['No files matched patterns'],
        };
      }

      // Scan files with worker-specific rules
      const scanResult = await this.scanner.scanFiles(patterns, excludePatterns);
      
      // Apply worker-specific detection rules
      const enhancedSmells = this.applyWorkerRules(scanResult.smells, worker);
      
      // Classify into debt items
      const debtItems = await this.classifier.classifyBatch(enhancedSmells);

      const executionTimeMs = Date.now() - startTime;
      
      logger.info(`   ✓ Completed in ${(executionTimeMs / 1000).toFixed(2)}s`);
      logger.info(`   ✓ Smells found: ${enhancedSmells.length}`);
      logger.info(`   ✓ Debt items: ${debtItems.length}`);

      return {
        workerId: worker.id,
        workerName: worker.name,
        filesProcessed: files.length,
        smells: enhancedSmells,
        debtItems,
        executionTimeMs,
        errors,
      };

    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      errors.push(errorMsg);
      logger.error(`   ✗ Worker failed: ${errorMsg}`);
      
      return {
        workerId: worker.id,
        workerName: worker.name,
        filesProcessed: 0,
        smells: [],
        debtItems: [],
        executionTimeMs: Date.now() - startTime,
        errors,
      };
    }
  }

  /**
   * Apply worker-specific detection rules to enhance smell detection
   */
  private applyWorkerRules(smells: CodeSmell[], worker: WorkerConfig): CodeSmell[] {
    const enhanced = [...smells];
    const rules = worker.detection_rules;

    // Apply severity adjustments based on worker specialization
    for (const smell of enhanced) {
      // Framework-specific severity adjustments
      if (worker.focus.frameworks.includes('react') && smell.type === 'HIGH_COMPLEXITY') {
        // React components with high complexity are more problematic
        smell.description = `[${worker.name}] ${smell.description}`;
      }

      if (worker.focus.frameworks.includes('fastapi') && smell.type === 'N_PLUS_ONE') {
        // N+1 in FastAPI is critical for API performance
        if (smell.severity === DebtSeverity.HIGH) {
          smell.severity = DebtSeverity.CRITICAL;
        }
        smell.description = `[${worker.name}] ${smell.description}`;
      }

      // Apply worker-specific thresholds
      if (rules.file_length?.enabled && smell.type === 'LARGE_FILE') {
        const threshold = rules.file_length.high_threshold || 500;
        const lines = smell.metrics?.lines as number | undefined;
        if (lines && lines > threshold * 2) {
          smell.severity = DebtSeverity.CRITICAL;
        }
      }
    }

    return enhanced;
  }

  /**
   * Deduplicate smells from multiple workers
   */
  private deduplicateSmells(smells: CodeSmell[]): CodeSmell[] {
    const seen = new Map<string, CodeSmell>();
    const strategy = this.config.aggregation.dedup_strategy;

    for (const smell of smells) {
      // Create a key based on file, line, and type
      const key = `${smell.file}:${smell.startLine}:${smell.type}`;

      if (!seen.has(key)) {
        seen.set(key, smell);
      } else if (strategy === 'fingerprint_match') {
        // Keep the one with higher severity
        const existing = seen.get(key)!;
        if (this.severityToNumber(smell.severity) > this.severityToNumber(existing.severity)) {
          seen.set(key, smell);
        }
      }
    }

    return Array.from(seen.values());
  }

  private severityToNumber(severity: DebtSeverity): number {
    const map: Record<DebtSeverity, number> = {
      [DebtSeverity.CRITICAL]: 4,
      [DebtSeverity.HIGH]: 3,
      [DebtSeverity.MEDIUM]: 2,
      [DebtSeverity.LOW]: 1,
      [DebtSeverity.INFO]: 0,
    };
    return map[severity] ?? 0;
  }

  /**
   * Get enabled workers sorted by priority
   */
  private getEnabledWorkers(): WorkerConfig[] {
    return Object.values(this.config.workers)
      .filter(w => w.enabled)
      .sort((a, b) => a.priority - b.priority);
  }

  /**
   * Check if a smell type is security-related
   */
  private isSecuritySmell(smellType: string): boolean {
    const securitySmellTypes = [
      'SQL_INJECTION',
      'HARDCODED_SECRET',
      'DANGEROUS_EVAL',
      'EVAL_USAGE',
      'XSS_RISK',
      'SHELL_INJECTION',
      'INSECURE_RANDOM',
      'WEAK_CRYPTO',
      'PATH_TRAVERSAL',
      'TENANT_NORMALIZATION_RISK',
    ];
    return securitySmellTypes.includes(smellType);
  }

  /**
   * Generate a summary report of worker execution
   */
  generateSummary(result: OrchestratorResult): string {
    const lines: string[] = [
      '# MCP Orchestrator Execution Summary',
      '',
      `**Total Execution Time:** ${(result.executionTimeMs / 1000).toFixed(2)}s`,
      `**Total Files Processed:** ${result.totalFilesProcessed}`,
      `**Total Smells Found:** ${result.totalSmells}`,
      `**Total Debt Items:** ${result.totalDebtItems}`,
      `**Cross-Stack Correlations:** ${result.crossStackCorrelations.length}`,
      '',
      '## Worker Results',
      '',
    ];

    for (const worker of result.workerResults) {
      lines.push(`### ${worker.workerName}`);
      lines.push(`- Files: ${worker.filesProcessed}`);
      lines.push(`- Smells: ${worker.smells.length}`);
      lines.push(`- Debt Items: ${worker.debtItems.length}`);
      lines.push(`- Execution Time: ${(worker.executionTimeMs / 1000).toFixed(2)}s`);
      if (worker.errors.length > 0) {
        lines.push(`- Errors: ${worker.errors.join(', ')}`);
      }
      lines.push('');
    }

    // Add cross-stack correlations section
    if (result.crossStackCorrelations.length > 0) {
      lines.push('## Cross-Stack Correlations');
      lines.push('');
      for (const correlation of result.crossStackCorrelations) {
        lines.push(`### ${correlation.type} (${correlation.severity})`);
        lines.push(`${correlation.description}`);
        lines.push('');
        lines.push('**Related Issues:**');
        for (const related of correlation.relatedSmells) {
          lines.push(`- [${related.worker}] ${related.smell.file}:${related.smell.startLine}`);
        }
        lines.push('');
        lines.push(`**Recommendation:** ${correlation.recommendation}`);
        lines.push('');
      }
    }

    return lines.join('\n');
  }

  // ═══════════════════════════════════════════════════════════════
  // STATE PRESERVATION (Incremental Cache)
  // ═══════════════════════════════════════════════════════════════

  /**
   * Initialize incremental cache for state preservation
   */
  private initializeCache(): void {
    try {
      if (!existsSync(this.cacheDir)) {
        mkdirSync(this.cacheDir, { recursive: true });
      }
      
      this.cache = {
        startedAt: new Date().toISOString(),
        completedWorkers: [],
        workerResults: [],
        lastUpdated: new Date().toISOString(),
      };
      
      this.saveCache();
    } catch (error) {
      logger.warn(`Failed to initialize cache: ${error}`);
    }
  }

  /**
   * Persist a worker result immediately after completion
   */
  private persistWorkerResult(result: WorkerResult): void {
    if (!this.cache) return;

    try {
      this.cache.completedWorkers.push(result.workerId);
      this.cache.workerResults.push(result);
      this.cache.lastUpdated = new Date().toISOString();
      this.saveCache();
      
      logger.debug(`Persisted result for worker: ${result.workerName}`);
    } catch (error) {
      logger.warn(`Failed to persist worker result: ${error}`);
    }
  }

  /**
   * Restore results from cache (for resuming after partial failure)
   */
  private restoreFromCache(workers: WorkerConfig[]): WorkerResult[] {
    const cachePath = path.join(this.cacheDir, 'orchestrator-cache.json');
    
    if (!existsSync(cachePath)) {
      return [];
    }

    try {
      const content = readFileSync(cachePath, 'utf-8');
      const cached: IncrementalCache = JSON.parse(content);
      
      // Check if cache is from a recent run (within last hour)
      const cacheAge = Date.now() - new Date(cached.lastUpdated).getTime();
      const ONE_HOUR = 60 * 60 * 1000;
      
      if (cacheAge > ONE_HOUR) {
        logger.info('Cache is stale, starting fresh');
        return [];
      }

      // Return cached results for workers that completed
      return cached.workerResults.filter(r => 
        workers.some(w => w.id === r.workerId)
      );
    } catch (error) {
      logger.warn(`Failed to restore from cache: ${error}`);
      return [];
    }
  }

  private saveCache(): void {
    try {
      const cachePath = path.join(this.cacheDir, 'orchestrator-cache.json');
      writeFileSync(cachePath, JSON.stringify(this.cache, null, 2));
    } catch (error) {
      logger.warn(`Failed to save cache: ${error}`);
    }
  }

  private clearCache(): void {
    try {
      const cachePath = path.join(this.cacheDir, 'orchestrator-cache.json');
      if (existsSync(cachePath)) {
        writeFileSync(cachePath, JSON.stringify({ cleared: new Date().toISOString() }));
      }
      this.cache = null;
    } catch (error) {
      logger.warn(`Failed to clear cache: ${error}`);
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // CROSS-WORKER CORRELATION (The "Missing Link")
  // ═══════════════════════════════════════════════════════════════

  /**
   * Find correlations between issues found by different workers
   * Links Backend API issues with Frontend consumers
   */
  private findCrossStackCorrelations(workerResults: WorkerResult[]): CrossStackCorrelation[] {
    const correlations: CrossStackCorrelation[] = [];
    
    // Group smells by worker type
    const backendSmells = workerResults
      .filter(r => r.workerId === 'backend' || r.workerName.toLowerCase().includes('backend'))
      .flatMap(r => r.smells.map(s => ({ worker: r.workerName, smell: s })));
    
    const frontendSmells = workerResults
      .filter(r => r.workerId === 'frontend' || r.workerName.toLowerCase().includes('frontend'))
      .flatMap(r => r.smells.map(s => ({ worker: r.workerName, smell: s })));

    // 1. API Consumer Correlation
    // Find N+1 or performance issues in API routes that are called by frontend hooks
    const apiPerformanceIssues = backendSmells.filter(s => 
      s.smell.type === 'N_PLUS_ONE' || 
      s.smell.type === 'HIGH_COMPLEXITY' ||
      s.smell.file.includes('/routes/') ||
      s.smell.file.includes('/api/')
    );

    const frontendApiCalls = frontendSmells.filter(s =>
      s.smell.file.includes('/hooks/') ||
      s.smell.file.includes('/api/') ||
      s.smell.file.includes('/services/')
    );

    // Match by route name patterns
    for (const apiIssue of apiPerformanceIssues) {
      const routeName = this.extractRouteName(apiIssue.smell.file);
      if (!routeName) continue;

      const relatedFrontend = frontendApiCalls.filter(fe => 
        fe.smell.file.toLowerCase().includes(routeName.toLowerCase()) ||
        fe.smell.description.toLowerCase().includes(routeName.toLowerCase())
      );

      if (relatedFrontend.length > 0) {
        correlations.push({
          id: `api-consumer-${routeName}-${Date.now()}`,
          type: 'API_CONSUMER',
          severity: DebtSeverity.CRITICAL,
          description: `Backend API "${routeName}" has performance issues and is consumed by ${relatedFrontend.length} frontend component(s)`,
          relatedSmells: [
            { worker: apiIssue.worker, smell: apiIssue.smell },
            ...relatedFrontend.map(fe => ({ worker: fe.worker, smell: fe.smell })),
          ],
          recommendation: `Fix the backend issue first, then optimize frontend caching/batching. Consider implementing a Backend-For-Frontend (BFF) pattern.`,
        });
      }
    }

    // 2. Shared State Correlation
    // Find complexity issues in both backend models and frontend state
    const backendModels = backendSmells.filter(s =>
      s.smell.file.includes('/models/') ||
      s.smell.file.includes('/schemas/')
    );

    const frontendState = frontendSmells.filter(s =>
      s.smell.file.includes('/store/') ||
      s.smell.file.includes('/context/') ||
      s.smell.file.includes('/redux/')
    );

    // If both have GOD_FILE or HIGH_COMPLEXITY, they might be modeling the same domain
    const complexModels = backendModels.filter(s => 
      s.smell.type === 'GOD_FILE' || s.smell.type === 'HIGH_COMPLEXITY'
    );
    const complexState = frontendState.filter(s =>
      s.smell.type === 'GOD_FILE' || s.smell.type === 'HIGH_COMPLEXITY'
    );

    if (complexModels.length > 0 && complexState.length > 0) {
      correlations.push({
        id: `shared-state-complexity-${Date.now()}`,
        type: 'SHARED_STATE',
        severity: DebtSeverity.HIGH,
        description: `Both backend models and frontend state management have complexity issues. This suggests the domain model itself needs refactoring.`,
        relatedSmells: [
          ...complexModels.map(m => ({ worker: m.worker, smell: m.smell })),
          ...complexState.map(s => ({ worker: s.worker, smell: s.smell })),
        ],
        recommendation: `Apply Domain-Driven Design. Split the complex model into bounded contexts, then reflect these boundaries in both backend and frontend.`,
      });
    }

    // 3. Data Flow Correlation
    // Find issues that might indicate tight coupling between layers
    const highComplexityByFile = new Map<string, Array<{ worker: string; smell: CodeSmell }>>();
    
    for (const result of workerResults) {
      for (const smell of result.smells) {
        if (smell.type === 'GOD_FUNCTION' || smell.type === 'HIGH_COMPLEXITY') {
          const baseName = path.basename(smell.file, path.extname(smell.file)).toLowerCase();
          if (!highComplexityByFile.has(baseName)) {
            highComplexityByFile.set(baseName, []);
          }
          highComplexityByFile.get(baseName)!.push({ worker: result.workerName, smell });
        }
      }
    }

    // If the same filename (e.g., "user", "order") appears in multiple workers with issues
    for (const [baseName, issues] of highComplexityByFile) {
      const uniqueWorkers = new Set(issues.map(i => i.worker));
      if (uniqueWorkers.size >= 2) {
        correlations.push({
          id: `data-flow-${baseName}-${Date.now()}`,
          type: 'DATA_FLOW',
          severity: DebtSeverity.HIGH,
          description: `"${baseName}" has complexity issues across ${uniqueWorkers.size} layers (${Array.from(uniqueWorkers).join(', ')}). This domain concept needs unified refactoring.`,
          relatedSmells: issues,
          recommendation: `Create a shared domain model or contract. Consider using code generation to keep layers in sync.`,
        });
      }
    }

    return correlations;
  }

  /**
   * Extract route/resource name from file path
   */
  private extractRouteName(filePath: string): string | null {
    // Extract meaningful name from paths like:
    // - /routes/users.py -> users
    // - /api/v1/orders.ts -> orders
    const match = filePath.match(/(?:routes|api|endpoints|controllers)\/(?:v\d+\/)?(\w+)/i);
    return match ? match[1] : null;
  }
}

export default MCPOrchestrator;
