/**
 * Tests for The Ratchet
 */

import { Ratchet } from '../src/ratchet';
import { DebtRegistry } from '../src/registry';
import { DebtSeverity } from '../src/types';
import { existsSync, unlinkSync, writeFileSync } from 'fs';

const TEST_REGISTRY_PATH = './test-ratchet-registry.json';
const TEST_BASELINE_PATH = './test-baseline.json';

describe('Ratchet', () => {
  let registry: DebtRegistry;
  let ratchet: Ratchet;

  beforeEach(() => {
    // Clean up
    [TEST_REGISTRY_PATH, TEST_BASELINE_PATH].forEach((path) => {
      if (existsSync(path)) unlinkSync(path);
    });

    // Create baseline
    const baseline = {
      coverage: { lines: 80, statements: 80, functions: 75, branches: 70 },
      debtCount: 5,
      debtByType: {},
      debtBySeverity: {},
      totalLines: 10000,
      measuredAt: new Date().toISOString(),
      commit: 'abc123',
    };
    writeFileSync(TEST_BASELINE_PATH, JSON.stringify(baseline));

    registry = new DebtRegistry(TEST_REGISTRY_PATH, false);
    ratchet = new Ratchet(registry, TEST_BASELINE_PATH);
  });

  afterEach(() => {
    [TEST_REGISTRY_PATH, TEST_BASELINE_PATH].forEach((path) => {
      if (existsSync(path)) unlinkSync(path);
    });
  });

  describe('generateReport', () => {
    it('should generate markdown report for passed check', () => {
      const result = {
        passed: true,
        metrics: {
          current: {
            coverage: { lines: 85, statements: 85, functions: 80, branches: 75 },
            debtCount: 3,
            debtByType: {} as any,
            debtBySeverity: {} as any,
            totalLines: 10000,
            measuredAt: new Date().toISOString(),
            commit: 'def456',
          },
          baseline: {
            coverage: { lines: 80, statements: 80, functions: 75, branches: 70 },
            debtCount: 5,
            debtByType: {} as any,
            debtBySeverity: {} as any,
            totalLines: 10000,
            measuredAt: new Date().toISOString(),
            commit: 'abc123',
          },
        },
        violations: [],
        improvements: ['lines coverage improved by 5%', 'Resolved 2 debt items'],
      };

      const report = ratchet.generateReport(result);

      expect(report).toContain('✅ PASSED');
      expect(report).toContain('Improvements');
      expect(report).toContain('lines coverage improved by 5%');
    });

    it('should generate markdown report for failed check', () => {
      const result = {
        passed: false,
        metrics: {
          current: {
            coverage: { lines: 75, statements: 75, functions: 70, branches: 65 },
            debtCount: 8,
            debtByType: {} as any,
            debtBySeverity: {} as any,
            totalLines: 10000,
            measuredAt: new Date().toISOString(),
            commit: 'def456',
          },
          baseline: {
            coverage: { lines: 80, statements: 80, functions: 75, branches: 70 },
            debtCount: 5,
            debtByType: {} as any,
            debtBySeverity: {} as any,
            totalLines: 10000,
            measuredAt: new Date().toISOString(),
            commit: 'abc123',
          },
        },
        violations: [
          {
            type: 'COVERAGE_DROP' as const,
            description: 'lines coverage dropped from 80% to 75%',
            severity: DebtSeverity.CRITICAL,
            details: { metric: 'lines', baseline: 80, current: 75, delta: -5 },
          },
        ],
        improvements: [],
      };

      const report = ratchet.generateReport(result);

      expect(report).toContain('❌ FAILED');
      expect(report).toContain('Violations');
      expect(report).toContain('COVERAGE_DROP');
    });
  });
});
