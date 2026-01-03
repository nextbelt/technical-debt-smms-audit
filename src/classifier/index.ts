/**
 * Debt Classification Engine
 * Generates fingerprints, calculates severity, and weighs by churn score
 */

import { createHash } from 'crypto';
import {
  CodeSmell,
  DebtItem,
  DebtType,
  DebtSeverity,
  DebtStatus,
  DebtFingerprint,
} from '../types';
import { calculateChurnScore } from '../utils/git-helper';
import { Logger } from '../utils/logger';

const logger = new Logger('DebtClassifier');

export class DebtClassifier {
  /**
   * Generate a unique fingerprint for a code smell
   */
  generateFingerprint(smell: CodeSmell): string {
    const normalized = this.normalizeSmell(smell);
    const hash = createHash('sha256').update(JSON.stringify(normalized)).digest('hex').substring(0, 12);

    return `debt-${new Date().getFullYear()}-${hash}-${smell.type.toLowerCase()}`;
  }

  /**
   * Convert code smell to debt item with churn weighting
   */
  async classify(smell: CodeSmell): Promise<DebtItem> {
    const fingerprint = this.generateFingerprint(smell);
    const churnScore = await calculateChurnScore(smell.file);
    let adjustedSeverity = this.adjustSeverityByChurn(smell.severity, churnScore);

    const debtType = this.mapSmellToDebtType(smell.type);

    // CHANGE-DRIVEN PRIORITIZATION: High churn + low coverage = CRITICAL
    if (smell.type === 'LOW_COVERAGE' && churnScore > 75) {
      // Escalate LOW_COVERAGE to HIGH_RISK_UNTESTED with CRITICAL severity
      return {
        fingerprint,
        type: DebtType.TESTING,
        severity: DebtSeverity.CRITICAL,
        file: smell.file,
        startLine: smell.startLine,
        endLine: smell.endLine,
        lines: smell.endLine ? smell.endLine - smell.startLine + 1 : 1,
        churnScore,
        description: `HIGH RISK: File has high churn (${churnScore}) but low coverage (${smell.metrics?.lineCoverage}%). ` +
                     `This combination is the #1 predictor of production bugs.`,
        identifiedAt: new Date().toISOString(),
        status: DebtStatus.IDENTIFIED,
        waiver: null,
        metadata: { ...smell.metrics, escalatedFrom: 'LOW_COVERAGE' },
      };
    }

    return {
      fingerprint,
      type: debtType,
      severity: adjustedSeverity,
      file: smell.file,
      startLine: smell.startLine,
      endLine: smell.endLine,
      lines: smell.endLine ? smell.endLine - smell.startLine + 1 : 1,
      churnScore,
      description: smell.description,
      identifiedAt: new Date().toISOString(),
      status: DebtStatus.IDENTIFIED,
      waiver: null,
      metadata: smell.metrics,
    };
  }

  /**
   * Batch classify multiple smells
   */
  async classifyBatch(smells: CodeSmell[]): Promise<DebtItem[]> {
    logger.info(`Classifying ${smells.length} code smells...`);
    const debtItems: DebtItem[] = [];

    for (const smell of smells) {
      try {
        const item = await this.classify(smell);
        debtItems.push(item);
      } catch (error) {
        logger.error(`Failed to classify smell in ${smell.file}: ${error}`);
      }
    }

    logger.info(`Classified ${debtItems.length} debt items`);
    return debtItems;
  }

  /**
   * Adjust severity based on churn score (Hotspots get escalated)
   */
  private adjustSeverityByChurn(baseSeverity: DebtSeverity, churnScore: number): DebtSeverity {
    // High churn (>75) escalates severity
    if (churnScore > 75) {
      if (baseSeverity === DebtSeverity.MEDIUM) return DebtSeverity.HIGH;
      if (baseSeverity === DebtSeverity.HIGH) return DebtSeverity.CRITICAL;
    }

    // Medium churn (50-75) escalates by one level for lower severities
    if (churnScore > 50) {
      if (baseSeverity === DebtSeverity.LOW) return DebtSeverity.MEDIUM;
      if (baseSeverity === DebtSeverity.MEDIUM) return DebtSeverity.HIGH;
    }

    return baseSeverity;
  }

  /**
   * Map code smell type to debt category
   */
  private mapSmellToDebtType(smellType: string): DebtType {
    const mapping: Record<string, DebtType> = {
      // Architectural Debt
      GOD_FILE: DebtType.ARCHITECTURAL,
      GOD_FUNCTION: DebtType.ARCHITECTURAL,
      CIRCULAR_DEPENDENCY: DebtType.ARCHITECTURAL,
      LEAKY_ABSTRACTION: DebtType.ARCHITECTURAL,
      MIDDLEWARE_DB_ACCESS: DebtType.ARCHITECTURAL,
      
      // Maintainability Debt
      LARGE_FILE: DebtType.MAINTAINABILITY,
      HIGH_COMPLEXITY: DebtType.MAINTAINABILITY,
      DEAD_CODE: DebtType.MAINTAINABILITY,
      BARREL_BYPASS: DebtType.MAINTAINABILITY,
      ZOMBIE_CODE: DebtType.MAINTAINABILITY,
      MAGIC_NUMBERS: DebtType.MAINTAINABILITY,
      MAGIC_NUMBER: DebtType.MAINTAINABILITY,
      GLOBAL_MUTABLE_STATE: DebtType.MAINTAINABILITY,
      ASYNC_CACHE_ANTIPATTERN: DebtType.MAINTAINABILITY,
      
      // Performance Debt - Enhanced
      N_PLUS_ONE: DebtType.PERFORMANCE,
      INLINE_HANDLERS: DebtType.PERFORMANCE,
      UNBOUNDED_QUERY: DebtType.PERFORMANCE,
      MEMORY_LEAK: DebtType.PERFORMANCE,
      INEFFICIENT_LOOP: DebtType.PERFORMANCE,
      MISSING_CACHE_INVALIDATION: DebtType.PERFORMANCE,
      SYNC_IN_ASYNC: DebtType.PERFORMANCE,
      
      // Security Debt - Enhanced
      SQL_INJECTION: DebtType.SECURITY,
      HARDCODED_SECRET: DebtType.SECURITY,
      EVAL_USAGE: DebtType.SECURITY,
      DANGEROUS_EVAL: DebtType.SECURITY,
      XSS_RISK: DebtType.SECURITY,
      SHELL_INJECTION: DebtType.SECURITY,
      INSECURE_RANDOM: DebtType.SECURITY,
      WEAK_CRYPTO: DebtType.SECURITY,
      PATH_TRAVERSAL: DebtType.SECURITY,
      TENANT_NORMALIZATION_RISK: DebtType.SECURITY,
      
      // Reliability Debt (Error Handling)
      SILENT_CATCH: DebtType.MAINTAINABILITY,
      UNHANDLED_PROMISE: DebtType.MAINTAINABILITY,
      
      // Testing Debt
      MISSING_TESTS: DebtType.TESTING,
      MISSING_TEST_FILE: DebtType.TESTING,
      LOW_COVERAGE: DebtType.TESTING,
      CRITICAL_TESTING_GAP: DebtType.TESTING,
      UNTESTED_ENDPOINT: DebtType.TESTING,
      HIGH_RISK_UNTESTED: DebtType.TESTING,
      HARD_DEPENDENCY: DebtType.TESTING,
      GLOBAL_STATE_DEPENDENCY: DebtType.TESTING,
      BRITTLE_TEST: DebtType.TESTING,
      EXCESSIVE_MOCKING: DebtType.TESTING,
      
      // Documentation Debt - Enhanced
      MISSING_DOCUMENTATION: DebtType.DOCUMENTATION,
      MISSING_JSDOC: DebtType.DOCUMENTATION,
      MISSING_DOCSTRING: DebtType.DOCUMENTATION,
      UNDOCUMENTED_COMPLEXITY: DebtType.DOCUMENTATION,
      MISSING_README: DebtType.DOCUMENTATION,
      OUTDATED_DOCS: DebtType.DOCUMENTATION,
      
      // Dependency Debt - NEW
      TIGHT_COUPLING: DebtType.ARCHITECTURAL,
      DEPRECATED_API: DebtType.MAINTAINABILITY,
      OUTDATED_DEPENDENCY: DebtType.OPERATIONAL,
      PINNED_VERSION_RISK: DebtType.OPERATIONAL,
      
      // React-Specific Debt (State Management)
      REACTIVE_SPAGHETTI: DebtType.MAINTAINABILITY,
      STATE_BLOAT: DebtType.MAINTAINABILITY,
      HOOK_OVERLOAD: DebtType.MAINTAINABILITY,
      PROP_DRILLING: DebtType.ARCHITECTURAL,

      // Schema Standardization Debt - NEW
      INCONSISTENT_SCHEMA: DebtType.ARCHITECTURAL,
      VOCABULARY_DEBT: DebtType.MAINTAINABILITY,
      MISSING_PLURALIZATION: DebtType.MAINTAINABILITY,
      CASING_VIOLATION: DebtType.MAINTAINABILITY,
      ORPHANED_FOREIGN_KEY: DebtType.ARCHITECTURAL,
      TRUNCATED_NAME: DebtType.MAINTAINABILITY,
    };

    return mapping[smellType] || DebtType.MAINTAINABILITY;
  }

  /**
   * Normalize smell for consistent fingerprinting
   */
  private normalizeSmell(smell: CodeSmell): DebtFingerprint {
    const content = `${smell.file}:${smell.startLine}:${smell.type}`;
    const hash = createHash('sha256').update(content).digest('hex');

    return {
      type: this.mapSmellToDebtType(smell.type),
      file: smell.file,
      startLine: smell.startLine,
      endLine: smell.endLine,
      hash,
    };
  }

  /**
   * Calculate debt score (for prioritization)
   * Factors: Severity × Churn × Critical Path
   */
  calculateDebtScore(item: DebtItem): number {
    const severityWeights = {
      [DebtSeverity.CRITICAL]: 100,
      [DebtSeverity.HIGH]: 75,
      [DebtSeverity.MEDIUM]: 50,
      [DebtSeverity.LOW]: 25,
      [DebtSeverity.INFO]: 10,
    };

    // Critical directories where debt causes the most friction
    const criticalPaths = [
      '/middleware/', '/auth/', '/services/', '/api/',
      '/database/', '/migrations/', '/security/',
      '/payments/', '/billing/', '/core/',
    ];
    
    const isCriticalPath = criticalPaths.some(path => 
      item.file.toLowerCase().includes(path.toLowerCase())
    );

    const baseSeverity = severityWeights[item.severity];
    const churnMultiplier = 1 + item.churnScore / 100;
    const pathMultiplier = isCriticalPath ? 1.5 : 1.0; // 50% boost for critical files

    return Math.round(baseSeverity * churnMultiplier * pathMultiplier);
  }

  /**
   * Check if file is on a critical path (for reporting)
   */
  isCriticalPath(filePath: string): boolean {
    const criticalPaths = [
      '/middleware/', '/auth/', '/services/', '/api/',
      '/database/', '/migrations/', '/security/',
      '/payments/', '/billing/', '/core/',
    ];
    return criticalPaths.some(path => 
      filePath.toLowerCase().includes(path.toLowerCase())
    );
  }
}
