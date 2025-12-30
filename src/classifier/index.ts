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
} from '@types/index';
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
    const adjustedSeverity = this.adjustSeverityByChurn(smell.severity, churnScore);

    const debtType = this.mapSmellToDebtType(smell.type);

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
      GOD_FILE: DebtType.ARCHITECTURAL,
      GOD_FUNCTION: DebtType.ARCHITECTURAL,
      LARGE_FILE: DebtType.MAINTAINABILITY,
      HIGH_COMPLEXITY: DebtType.MAINTAINABILITY,
      N_PLUS_ONE: DebtType.PERFORMANCE,
      DEAD_CODE: DebtType.MAINTAINABILITY,
      MISSING_TESTS: DebtType.TESTING,
      SQL_INJECTION: DebtType.SECURITY,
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
   */
  calculateDebtScore(item: DebtItem): number {
    const severityWeights = {
      [DebtSeverity.CRITICAL]: 100,
      [DebtSeverity.HIGH]: 75,
      [DebtSeverity.MEDIUM]: 50,
      [DebtSeverity.LOW]: 25,
      [DebtSeverity.INFO]: 10,
    };

    const baseSeverity = severityWeights[item.severity];
    const churnMultiplier = 1 + item.churnScore / 100;

    return Math.round(baseSeverity * churnMultiplier);
  }
}
