/**
 * Code Scanner - Multi-language AST analysis using Tree-sitter
 * Detects: God functions, N+1 queries, cognitive complexity, dead code
 */

import Parser from 'tree-sitter';
import TypeScript from 'tree-sitter-typescript';
import Python from 'tree-sitter-python';
import JavaScript from 'tree-sitter-javascript';
import { readFileSync } from 'fs';
import { glob } from 'glob';
import { CodeSmell, DebtSeverity, ScanResult } from '@types/index';
import { calculateChurnScore } from '../utils/git-helper';
import { Logger } from '../utils/logger';

const logger = new Logger('CodeScanner');

interface ParserConfig {
  language: string;
  parser: Parser.Language;
  extensions: string[];
}

export class CodeScanner {
  private parsers: Map<string, Parser>;
  private configs: ParserConfig[];

  constructor() {
    this.parsers = new Map();
    this.configs = [
      {
        language: 'typescript',
        parser: TypeScript.typescript,
        extensions: ['.ts', '.tsx'],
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
    logger.info('Starting code scan...');
    const files = await glob(patterns, { ignore: excludePatterns });

    const smells: CodeSmell[] = [];
    let totalLines = 0;
    let totalComplexity = 0;
    let fileCount = 0;

    for (const file of files) {
      try {
        const fileSmells = await this.scanFile(file);
        smells.push(...fileSmells);

        const content = readFileSync(file, 'utf-8');
        const lines = content.split('\n').length;
        totalLines += lines;
        fileCount++;
      } catch (error) {
        logger.warn(`Failed to scan ${file}: ${error}`);
      }
    }

    const hotspots = await this.identifyHotspots(files);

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

  private async scanFile(filePath: string): Promise<CodeSmell[]> {
    const content = readFileSync(filePath, 'utf-8');
    const parser = this.getParserForFile(filePath);

    if (!parser) {
      return [];
    }

    const tree = parser.parse(content);
    const smells: CodeSmell[] = [];

    // Check file length (500-line rule)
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

    // Analyze AST for function-level issues
    this.analyzeFunctions(tree.rootNode, filePath, smells, content);

    // Detect N+1 queries
    this.detectNPlusOne(tree.rootNode, filePath, smells, content);

    // Detect dead code
    this.detectDeadCode(tree.rootNode, filePath, smells, content);

    return smells;
  }

  private analyzeFunctions(
    node: Parser.SyntaxNode,
    filePath: string,
    smells: CodeSmell[],
    content: string
  ): void {
    if (this.isFunctionNode(node)) {
      const startLine = node.startPosition.row + 1;
      const endLine = node.endPosition.row + 1;
      const functionLines = endLine - startLine + 1;

      // God function detection
      if (functionLines > 100) {
        smells.push({
          type: 'GOD_FUNCTION',
          severity: DebtSeverity.HIGH,
          file: filePath,
          startLine,
          endLine,
          description: `Function has ${functionLines} lines. Should be < 50 lines.`,
          metrics: { lines: functionLines },
        });
      }

      // Cognitive complexity
      const complexity = this.calculateCognitiveComplexity(node);
      if (complexity > 15) {
        smells.push({
          type: 'HIGH_COMPLEXITY',
          severity: DebtSeverity.MEDIUM,
          file: filePath,
          startLine,
          endLine,
          description: `Cognitive complexity: ${complexity}. Threshold: 15.`,
          metrics: { complexity },
        });
      }
    }

    // Recurse through children
    for (let i = 0; i < node.childCount; i++) {
      this.analyzeFunctions(node.child(i)!, filePath, smells, content);
    }
  }

  private detectNPlusOne(
    node: Parser.SyntaxNode,
    filePath: string,
    smells: CodeSmell[],
    content: string
  ): void {
    // Detect database queries inside loops
    if (this.isLoopNode(node)) {
      let hasQuery = false;
      this.traverseForQueries(node, (queryNode) => {
        hasQuery = true;
        const startLine = queryNode.startPosition.row + 1;
        smells.push({
          type: 'N_PLUS_ONE',
          severity: DebtSeverity.HIGH,
          file: filePath,
          startLine,
          description: 'Potential N+1 query: database call inside loop',
        });
      });
    }

    // Recurse
    for (let i = 0; i < node.childCount; i++) {
      this.detectNPlusOne(node.child(i)!, filePath, smells, content);
    }
  }

  private detectDeadCode(
    node: Parser.SyntaxNode,
    filePath: string,
    smells: CodeSmell[],
    content: string
  ): void {
    // Simplified dead code detection
    // In production, would track function references across the codebase
    if (this.isFunctionNode(node)) {
      const functionName = this.getFunctionName(node, content);
      if (functionName && functionName.startsWith('unused')) {
        const startLine = node.startPosition.row + 1;
        smells.push({
          type: 'DEAD_CODE',
          severity: DebtSeverity.LOW,
          file: filePath,
          startLine,
          description: `Potentially unused function: ${functionName}`,
        });
      }
    }

    for (let i = 0; i < node.childCount; i++) {
      this.detectDeadCode(node.child(i)!, filePath, smells, content);
    }
  }

  private calculateCognitiveComplexity(node: Parser.SyntaxNode): number {
    let complexity = 0;
    const complexityNodes = [
      'if_statement',
      'for_statement',
      'while_statement',
      'switch_statement',
      'catch_clause',
      'conditional_expression',
    ];

    if (complexityNodes.includes(node.type)) {
      complexity += 1;
    }

    for (let i = 0; i < node.childCount; i++) {
      complexity += this.calculateCognitiveComplexity(node.child(i)!);
    }

    return complexity;
  }

  private async identifyHotspots(files: string[]): Promise<any[]> {
    const hotspots = [];
    for (const file of files) {
      const churnScore = await calculateChurnScore(file);
      if (churnScore > 50) {
        hotspots.push({
          file,
          churnScore,
          commitCount: 0, // Placeholder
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

  private traverseForQueries(node: Parser.SyntaxNode, callback: (node: Parser.SyntaxNode) => void): void {
    const queryPatterns = ['await', 'query', 'find', 'select', 'execute'];
    const text = node.text.toLowerCase();

    if (queryPatterns.some((pattern) => text.includes(pattern))) {
      callback(node);
    }

    for (let i = 0; i < node.childCount; i++) {
      this.traverseForQueries(node.child(i)!, callback);
    }
  }

  private getFunctionName(node: Parser.SyntaxNode, content: string): string | null {
    const nameNode = node.childForFieldName('name');
    return nameNode ? content.substring(nameNode.startIndex, nameNode.endIndex) : null;
  }
}
