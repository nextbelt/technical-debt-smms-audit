/**
 * Tests for Debt Registry
 */

import { DebtRegistry } from '../src/registry';
import { DebtItem, DebtStatus, DebtType, DebtSeverity } from '../src/types';
import { existsSync, unlinkSync } from 'fs';

const TEST_REGISTRY_PATH = './test-debt-registry.json';

describe('DebtRegistry', () => {
  let registry: DebtRegistry;

  const createTestItem = (overrides: Partial<DebtItem> = {}): DebtItem => ({
    fingerprint: `test-${Date.now()}-${Math.random()}`,
    type: DebtType.ARCHITECTURAL,
    severity: DebtSeverity.HIGH,
    file: 'src/test.ts',
    startLine: 1,
    churnScore: 50,
    description: 'Test debt item',
    identifiedAt: new Date().toISOString(),
    status: DebtStatus.IDENTIFIED,
    waiver: null,
    ...overrides,
  });

  beforeEach(() => {
    // Clean up any existing test registry
    if (existsSync(TEST_REGISTRY_PATH)) {
      unlinkSync(TEST_REGISTRY_PATH);
    }
    registry = new DebtRegistry(TEST_REGISTRY_PATH, false);
  });

  afterEach(() => {
    if (existsSync(TEST_REGISTRY_PATH)) {
      unlinkSync(TEST_REGISTRY_PATH);
    }
  });

  describe('upsert', () => {
    it('should add new debt item', () => {
      const item = createTestItem();
      registry.upsert(item);

      const retrieved = registry.get(item.fingerprint);
      expect(retrieved).toBeDefined();
      expect(retrieved?.description).toBe(item.description);
    });

    it('should preserve status on update', () => {
      const item = createTestItem();
      registry.upsert(item);
      registry.updateStatus(item.fingerprint, DebtStatus.REMEDIATING);

      const updatedItem = createTestItem({ fingerprint: item.fingerprint });
      registry.upsert(updatedItem);

      const retrieved = registry.get(item.fingerprint);
      expect(retrieved?.status).toBe(DebtStatus.REMEDIATING);
    });
  });

  describe('getAll', () => {
    it('should return all items', () => {
      const item1 = createTestItem();
      const item2 = createTestItem();

      registry.upsert(item1);
      registry.upsert(item2);

      const all = registry.getAll();
      expect(all.length).toBe(2);
    });
  });

  describe('filter', () => {
    it('should filter by severity', () => {
      registry.upsert(createTestItem({ severity: DebtSeverity.CRITICAL }));
      registry.upsert(createTestItem({ severity: DebtSeverity.LOW }));
      registry.upsert(createTestItem({ severity: DebtSeverity.CRITICAL }));

      const critical = registry.filter((item) => item.severity === DebtSeverity.CRITICAL);
      expect(critical.length).toBe(2);
    });
  });

  describe('updateStatus', () => {
    it('should update item status', () => {
      const item = createTestItem();
      registry.upsert(item);

      registry.updateStatus(item.fingerprint, DebtStatus.RESOLVED);

      const retrieved = registry.get(item.fingerprint);
      expect(retrieved?.status).toBe(DebtStatus.RESOLVED);
    });
  });

  describe('addWaiver', () => {
    it('should add waiver and update status', () => {
      const item = createTestItem();
      registry.upsert(item);

      const waiver = {
        approver: 'Test User',
        approverEmail: 'test@example.com',
        rationale: 'Testing purposes',
        ttl: new Date(Date.now() + 86400000).toISOString(),
        issuedAt: new Date().toISOString(),
      };

      registry.addWaiver(item.fingerprint, waiver);

      const retrieved = registry.get(item.fingerprint);
      expect(retrieved?.waiver).toBeDefined();
      expect(retrieved?.waiver?.approver).toBe('Test User');
      expect(retrieved?.status).toBe(DebtStatus.WAIVED);
    });
  });

  describe('getExpiredWaivers', () => {
    it('should find expired waivers', () => {
      const item = createTestItem();
      registry.upsert(item);

      const expiredWaiver = {
        approver: 'Test User',
        approverEmail: 'test@example.com',
        rationale: 'Testing',
        ttl: new Date(Date.now() - 86400000).toISOString(), // Yesterday
        issuedAt: new Date().toISOString(),
      };

      registry.addWaiver(item.fingerprint, expiredWaiver);

      const expired = registry.getExpiredWaivers();
      expect(expired.length).toBe(1);
    });
  });

  describe('getStats', () => {
    it('should calculate correct statistics', () => {
      registry.upsert(createTestItem({ severity: DebtSeverity.CRITICAL, type: DebtType.ARCHITECTURAL }));
      registry.upsert(createTestItem({ severity: DebtSeverity.HIGH, type: DebtType.PERFORMANCE }));
      registry.upsert(createTestItem({ severity: DebtSeverity.CRITICAL, type: DebtType.SECURITY }));

      const stats = registry.getStats();

      expect(stats.totalDebt).toBe(3);
      expect(stats.bySeverity[DebtSeverity.CRITICAL]).toBe(2);
      expect(stats.bySeverity[DebtSeverity.HIGH]).toBe(1);
    });
  });
});
