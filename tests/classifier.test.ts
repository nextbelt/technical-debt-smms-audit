/**
 * Tests for Debt Classifier
 */

import { DebtClassifier } from '../src/classifier';
import { CodeSmell, DebtSeverity, DebtType, DebtStatus } from '../src/types';

describe('DebtClassifier', () => {
  let classifier: DebtClassifier;

  beforeEach(() => {
    classifier = new DebtClassifier();
  });

  describe('generateFingerprint', () => {
    it('should generate unique fingerprints for different smells', () => {
      const smell1: CodeSmell = {
        type: 'GOD_FILE',
        severity: DebtSeverity.CRITICAL,
        file: 'src/test.ts',
        startLine: 1,
        description: 'Test smell 1',
      };

      const smell2: CodeSmell = {
        type: 'GOD_FILE',
        severity: DebtSeverity.CRITICAL,
        file: 'src/other.ts',
        startLine: 1,
        description: 'Test smell 2',
      };

      const fp1 = classifier.generateFingerprint(smell1);
      const fp2 = classifier.generateFingerprint(smell2);

      expect(fp1).not.toBe(fp2);
    });

    it('should generate consistent fingerprints for same smell', () => {
      const smell: CodeSmell = {
        type: 'GOD_FILE',
        severity: DebtSeverity.CRITICAL,
        file: 'src/test.ts',
        startLine: 1,
        description: 'Test smell',
      };

      const fp1 = classifier.generateFingerprint(smell);
      const fp2 = classifier.generateFingerprint(smell);

      expect(fp1).toBe(fp2);
    });

    it('should include year and type in fingerprint', () => {
      const smell: CodeSmell = {
        type: 'GOD_FILE',
        severity: DebtSeverity.CRITICAL,
        file: 'src/test.ts',
        startLine: 1,
        description: 'Test',
      };

      const fp = classifier.generateFingerprint(smell);

      expect(fp).toMatch(/^debt-\d{4}-[a-f0-9]+-god_file$/);
    });
  });

  describe('classify', () => {
    it('should create debt item from smell', async () => {
      const smell: CodeSmell = {
        type: 'GOD_FILE',
        severity: DebtSeverity.CRITICAL,
        file: 'src/test.ts',
        startLine: 1,
        endLine: 2500,
        description: 'God file violation',
      };

      const item = await classifier.classify(smell);

      expect(item.type).toBe(DebtType.ARCHITECTURAL);
      expect(item.severity).toBe(DebtSeverity.CRITICAL);
      expect(item.status).toBe(DebtStatus.IDENTIFIED);
      expect(item.waiver).toBeNull();
    });

    it('should map N+1 to PERFORMANCE type', async () => {
      const smell: CodeSmell = {
        type: 'N_PLUS_ONE',
        severity: DebtSeverity.HIGH,
        file: 'src/test.ts',
        startLine: 10,
        description: 'N+1 query',
      };

      const item = await classifier.classify(smell);

      expect(item.type).toBe(DebtType.PERFORMANCE);
    });
  });

  describe('calculateDebtScore', () => {
    it('should return higher score for critical severity', () => {
      const criticalItem = {
        fingerprint: 'test-1',
        type: DebtType.ARCHITECTURAL,
        severity: DebtSeverity.CRITICAL,
        file: 'test.ts',
        startLine: 1,
        churnScore: 50,
        description: 'Test',
        identifiedAt: new Date().toISOString(),
        status: DebtStatus.IDENTIFIED,
        waiver: null,
      };

      const lowItem = {
        ...criticalItem,
        severity: DebtSeverity.LOW,
      };

      const criticalScore = classifier.calculateDebtScore(criticalItem);
      const lowScore = classifier.calculateDebtScore(lowItem);

      expect(criticalScore).toBeGreaterThan(lowScore);
    });

    it('should increase score with higher churn', () => {
      const baseItem = {
        fingerprint: 'test-1',
        type: DebtType.ARCHITECTURAL,
        severity: DebtSeverity.HIGH,
        file: 'test.ts',
        startLine: 1,
        churnScore: 0,
        description: 'Test',
        identifiedAt: new Date().toISOString(),
        status: DebtStatus.IDENTIFIED,
        waiver: null,
      };

      const highChurnItem = { ...baseItem, churnScore: 100 };

      const lowChurnScore = classifier.calculateDebtScore(baseItem);
      const highChurnScore = classifier.calculateDebtScore(highChurnItem);

      expect(highChurnScore).toBeGreaterThan(lowChurnScore);
    });
  });
});
