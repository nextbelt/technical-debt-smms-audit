/**
 * The Ratchet - CI/CD Enforcement Layer
 * Ensures non-negative progress: coverage never drops, debt requires waivers
 */

import { readFileSync, existsSync } from 'fs';
import { BaselineMetrics, RatchetResult, RatchetViolation, DebtSeverity } from '../types';
import { DebtRegistry } from '../registry';
import { Logger } from '../utils/logger';
import { getCoverageMetrics } from '../utils/coverage-helper';

const logger = new Logger('TheRatchet');

export class Ratchet {
  private registry: DebtRegistry;
  private baselinePath: string;

  constructor(registry: DebtRegistry, baselinePath: string = './baseline.json') {
    this.registry = registry;
    this.baselinePath = baselinePath;
  }

  /**
   * Main enforcement check - The Gatekeeper
   */
  async check(): Promise<RatchetResult> {
    logger.info('🔒 Running Ratchet enforcement checks...');

    const baseline = this.loadBaseline();
    const current = await this.getCurrentMetrics();

    const violations: RatchetViolation[] = [];
    const improvements: string[] = [];

    // Check 1: Coverage Ratchet
    this.checkCoverage(baseline, current, violations, improvements);

    // Check 2: Debt Count Ratchet
    this.checkDebtCount(baseline, current, violations, improvements);

    // Check 3: Expired Waivers
    this.checkExpiredWaivers(violations);

    // Check 4: New Critical Debt Without Waivers
    this.checkCriticalDebt(violations);

    const passed = violations.length === 0;

    if (passed) {
      logger.info('✅ Ratchet check PASSED');
      if (improvements.length > 0) {
        logger.info(`Improvements detected: ${improvements.join(', ')}`);
      }
    } else {
      logger.error(`❌ Ratchet check FAILED with ${violations.length} violation(s)`);
    }

    return {
      passed,
      metrics: { current, baseline },
      violations,
      improvements,
    };
  }

  /**
   * Check coverage doesn't drop
   */
  private checkCoverage(
    baseline: BaselineMetrics,
    current: BaselineMetrics,
    violations: RatchetViolation[],
    improvements: string[]
  ): void {
    const checks = [
      { name: 'lines', base: baseline.coverage.lines, curr: current.coverage.lines },
      { name: 'statements', base: baseline.coverage.statements, curr: current.coverage.statements },
      { name: 'functions', base: baseline.coverage.functions, curr: current.coverage.functions },
      { name: 'branches', base: baseline.coverage.branches, curr: current.coverage.branches },
    ];

    for (const check of checks) {
      if (check.curr < check.base) {
        violations.push({
          type: 'COVERAGE_DROP',
          description: `${check.name} coverage dropped from ${check.base}% to ${check.curr}%`,
          severity: DebtSeverity.CRITICAL,
          details: {
            metric: check.name,
            baseline: check.base,
            current: check.curr,
            delta: check.curr - check.base,
          },
        });
      } else if (check.curr > check.base) {
        improvements.push(`${check.name} coverage improved by ${check.curr - check.base}%`);
      }
    }
  }

  /**
   * Check debt count doesn't increase
   */
  private checkDebtCount(
    baseline: BaselineMetrics,
    current: BaselineMetrics,
    violations: RatchetViolation[],
    improvements: string[]
  ): void {
    if (current.debtCount > baseline.debtCount) {
      const delta = current.debtCount - baseline.debtCount;
      violations.push({
        type: 'NEW_DEBT',
        description: `Debt increased by ${delta} items (${baseline.debtCount} → ${current.debtCount})`,
        severity: DebtSeverity.HIGH,
        details: {
          baseline: baseline.debtCount,
          current: current.debtCount,
          delta,
        },
      });
    } else if (current.debtCount < baseline.debtCount) {
      const delta = baseline.debtCount - current.debtCount;
      improvements.push(`Resolved ${delta} debt items`);
    }
  }

  /**
   * Check for expired waivers
   * CRITICAL: Expired waivers are treated as hard build failures for audit compliance (SOC 2)
   */
  private checkExpiredWaivers(violations: RatchetViolation[]): void {
    const expired = this.registry.getExpiredWaivers();

    if (expired.length > 0) {
      // Expired waivers are CRITICAL - they represent audit compliance failures
      // A waiver expiring without resolution indicates a governance breakdown
      violations.push({
        type: 'EXPIRED_WAIVER',
        description: `🚨 AUDIT FAILURE: ${expired.length} debt items have expired waivers requiring immediate action`,
        severity: DebtSeverity.CRITICAL,  // Upgraded from HIGH for hard build failure
        details: {
          auditRisk: 'HIGH - Expired waivers violate SOC 2 compliance requirements',
          expiredItems: expired.map((item) => ({
            fingerprint: item.fingerprint,
            file: item.file,
            expiredOn: item.waiver?.ttl,
            approver: item.waiver?.approver,
            originalRationale: item.waiver?.rationale,
          })),
          requiredAction: 'Either resolve the debt or obtain a new waiver with updated TTL',
        },
      });
    }
  }

  /**
   * Check for new critical debt without waivers
   */
  private checkCriticalDebt(violations: RatchetViolation[]): void {
    const criticalDebt = this.registry.filter(
      (item) =>
        item.severity === DebtSeverity.CRITICAL &&
        item.waiver === null &&
        item.status === 'IDENTIFIED'
    );

    if (criticalDebt.length > 0) {
      violations.push({
        type: 'NEW_DEBT',
        description: `${criticalDebt.length} critical debt items require waivers`,
        severity: DebtSeverity.CRITICAL,
        details: {
          items: criticalDebt.map((item) => ({
            fingerprint: item.fingerprint,
            file: item.file,
            description: item.description,
          })),
        },
      });
    }
  }

  /**
   * Load baseline metrics
   */
  private loadBaseline(): BaselineMetrics {
    if (!existsSync(this.baselinePath)) {
      logger.warn('No baseline found, creating initial baseline');
      return this.createInitialBaseline();
    }

    try {
      const data = readFileSync(this.baselinePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      logger.error(`Failed to load baseline: ${error}`);
      return this.createInitialBaseline();
    }
  }

  /**
   * Get current metrics
   */
  private async getCurrentMetrics(): Promise<BaselineMetrics> {
    const stats = this.registry.getStats();
    const coverage = await getCoverageMetrics();

    return {
      coverage,
      debtCount: stats.totalDebt,
      debtByType: stats.byType,
      debtBySeverity: stats.bySeverity,
      totalLines: 0, // Placeholder
      measuredAt: new Date().toISOString(),
      commit: process.env.GIT_COMMIT || 'unknown',
    };
  }

  /**
   * Create initial baseline
   */
  private createInitialBaseline(): BaselineMetrics {
    return {
      coverage: { lines: 0, statements: 0, functions: 0, branches: 0 },
      debtCount: 0,
      debtByType: {} as any,
      debtBySeverity: {} as any,
      totalLines: 0,
      measuredAt: new Date().toISOString(),
      commit: 'initial',
    };
  }

  /**
   * Update baseline after passing checks
   */
  updateBaseline(metrics: BaselineMetrics): void {
    const fs = require('fs');
    fs.writeFileSync(this.baselinePath, JSON.stringify(metrics, null, 2));
    logger.info('📊 Baseline updated');
  }

  /**
   * Generate enforcement report
   */
  generateReport(result: RatchetResult): string {
    let report = '# Ratchet Enforcement Report\n\n';
    report += `**Status:** ${result.passed ? '✅ PASSED' : '❌ FAILED'}\n\n`;

    if (result.violations.length > 0) {
      report += '## Violations\n\n';
      for (const v of result.violations) {
        report += `- **${v.type}** [${v.severity}]: ${v.description}\n`;
      }
      report += '\n';
    }

    if (result.improvements.length > 0) {
      report += '## Improvements\n\n';
      for (const i of result.improvements) {
        report += `- ${i}\n`;
      }
      report += '\n';
    }

    report += '## Metrics Comparison\n\n';
    report += '| Metric | Baseline | Current | Delta |\n';
    report += '|--------|----------|---------|-------|\n';

    const { baseline, current } = result.metrics;
    report += `| Lines Coverage | ${baseline.coverage.lines}% | ${current.coverage.lines}% | ${current.coverage.lines - baseline.coverage.lines}% |\n`;
    report += `| Debt Count | ${baseline.debtCount} | ${current.debtCount} | ${current.debtCount - baseline.debtCount} |\n`;

    return report;
  }
}
