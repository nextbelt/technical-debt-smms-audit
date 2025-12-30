/**
 * Persistent Debt Registry
 * JSON/SQL ledger for tracking debt lifecycle: IDENTIFIED → ACCEPTED → REMEDIATING → RESOLVED
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';
import { DebtItem, DebtStatus, DebtType, DebtSeverity, Waiver } from '@types/index';
import { Logger } from '../utils/logger';

const logger = new Logger('DebtRegistry');

export interface RegistryStats {
  totalDebt: number;
  byStatus: Record<DebtStatus, number>;
  byType: Record<DebtType, number>;
  bySeverity: Record<DebtSeverity, number>;
  topHotspots: Array<{ file: string; debtCount: number; totalChurn: number }>;
}

export class DebtRegistry {
  private registryPath: string;
  private items: Map<string, DebtItem>;
  private backupEnabled: boolean;

  constructor(registryPath: string = './debt-registry.json', backupEnabled: boolean = true) {
    this.registryPath = registryPath;
    this.backupEnabled = backupEnabled;
    this.items = new Map();
    this.load();
  }

  /**
   * Load registry from disk
   */
  private load(): void {
    if (existsSync(this.registryPath)) {
      try {
        const data = readFileSync(this.registryPath, 'utf-8');
        const parsed = JSON.parse(data);
        this.items = new Map(parsed.items.map((item: DebtItem) => [item.fingerprint, item]));
        logger.info(`Loaded ${this.items.size} debt items from registry`);
      } catch (error) {
        logger.error(`Failed to load registry: ${error}`);
        this.items = new Map();
      }
    } else {
      logger.info('No existing registry found, starting fresh');
    }
  }

  /**
   * Save registry to disk
   */
  save(): void {
    try {
      // Backup existing registry
      if (this.backupEnabled && existsSync(this.registryPath)) {
        const backup = `${this.registryPath}.${Date.now()}.backup`;
        const current = readFileSync(this.registryPath, 'utf-8');
        writeFileSync(backup, current);
      }

      const data = {
        version: '1.0.0',
        lastUpdated: new Date().toISOString(),
        items: Array.from(this.items.values()),
      };

      writeFileSync(this.registryPath, JSON.stringify(data, null, 2));
      logger.info(`Saved ${this.items.size} debt items to registry`);
    } catch (error) {
      logger.error(`Failed to save registry: ${error}`);
      throw error;
    }
  }

  /**
   * Add or update debt item
   */
  upsert(item: DebtItem): void {
    const existing = this.items.get(item.fingerprint);

    if (existing) {
      // Preserve status transitions
      if (existing.status !== DebtStatus.RESOLVED) {
        item.status = existing.status;
      }
      // Preserve waivers
      if (existing.waiver && !item.waiver) {
        item.waiver = existing.waiver;
      }
    }

    this.items.set(item.fingerprint, item);
    logger.debug(`Upserted debt item: ${item.fingerprint}`);
  }

  /**
   * Batch upsert
   */
  upsertBatch(items: DebtItem[]): void {
    logger.info(`Upserting ${items.length} debt items...`);
    for (const item of items) {
      this.upsert(item);
    }
    this.save();
  }

  /**
   * Get debt item by fingerprint
   */
  get(fingerprint: string): DebtItem | undefined {
    return this.items.get(fingerprint);
  }

  /**
   * Get all debt items
   */
  getAll(): DebtItem[] {
    return Array.from(this.items.values());
  }

  /**
   * Filter debt items
   */
  filter(predicate: (item: DebtItem) => boolean): DebtItem[] {
    return this.getAll().filter(predicate);
  }

  /**
   * Update debt status
   */
  updateStatus(fingerprint: string, status: DebtStatus): void {
    const item = this.items.get(fingerprint);
    if (item) {
      item.status = status;
      this.items.set(fingerprint, item);
      logger.info(`Updated ${fingerprint} status to ${status}`);
      this.save();
    } else {
      logger.warn(`Debt item not found: ${fingerprint}`);
    }
  }

  /**
   * Add waiver to debt item
   */
  addWaiver(fingerprint: string, waiver: Waiver): void {
    const item = this.items.get(fingerprint);
    if (item) {
      item.waiver = waiver;
      item.status = DebtStatus.WAIVED;
      this.items.set(fingerprint, item);
      logger.info(`Added waiver to ${fingerprint} (TTL: ${waiver.ttl})`);
      this.save();
    } else {
      logger.warn(`Debt item not found: ${fingerprint}`);
    }
  }

  /**
   * Check for expired waivers
   */
  getExpiredWaivers(): DebtItem[] {
    const now = new Date();
    return this.filter((item) => {
      if (!item.waiver) return false;
      const ttl = new Date(item.waiver.ttl);
      return ttl < now;
    });
  }

  /**
   * Remove resolved debt items older than specified days
   */
  cleanup(daysOld: number = 90): number {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);

    let removed = 0;
    for (const [fingerprint, item] of this.items.entries()) {
      if (item.status === DebtStatus.RESOLVED) {
        const identifiedAt = new Date(item.identifiedAt);
        if (identifiedAt < cutoffDate) {
          this.items.delete(fingerprint);
          removed++;
        }
      }
    }

    if (removed > 0) {
      logger.info(`Cleaned up ${removed} resolved debt items`);
      this.save();
    }

    return removed;
  }

  /**
   * Get registry statistics
   */
  getStats(): RegistryStats {
    const all = this.getAll();

    const byStatus: Record<DebtStatus, number> = {
      [DebtStatus.IDENTIFIED]: 0,
      [DebtStatus.ACCEPTED]: 0,
      [DebtStatus.REMEDIATING]: 0,
      [DebtStatus.RESOLVED]: 0,
      [DebtStatus.WAIVED]: 0,
    };

    const byType: Record<DebtType, number> = {
      [DebtType.ARCHITECTURAL]: 0,
      [DebtType.PERFORMANCE]: 0,
      [DebtType.SECURITY]: 0,
      [DebtType.MAINTAINABILITY]: 0,
      [DebtType.TESTING]: 0,
      [DebtType.DOCUMENTATION]: 0,
    };

    const bySeverity: Record<DebtSeverity, number> = {
      [DebtSeverity.CRITICAL]: 0,
      [DebtSeverity.HIGH]: 0,
      [DebtSeverity.MEDIUM]: 0,
      [DebtSeverity.LOW]: 0,
      [DebtSeverity.INFO]: 0,
    };

    const fileDebt = new Map<string, { count: number; churn: number }>();

    for (const item of all) {
      byStatus[item.status]++;
      byType[item.type]++;
      bySeverity[item.severity]++;

      const current = fileDebt.get(item.file) || { count: 0, churn: 0 };
      fileDebt.set(item.file, {
        count: current.count + 1,
        churn: current.churn + item.churnScore,
      });
    }

    const topHotspots = Array.from(fileDebt.entries())
      .map(([file, data]) => ({ file, debtCount: data.count, totalChurn: data.churn }))
      .sort((a, b) => b.totalChurn - a.totalChurn)
      .slice(0, 10);

    return {
      totalDebt: all.length,
      byStatus,
      byType,
      bySeverity,
      topHotspots,
    };
  }

  /**
   * Export to CSV for analysis
   */
  exportToCSV(): string {
    const headers = [
      'Fingerprint',
      'Type',
      'Severity',
      'Status',
      'File',
      'Lines',
      'ChurnScore',
      'IdentifiedAt',
      'HasWaiver',
    ];

    const rows = this.getAll().map((item) => [
      item.fingerprint,
      item.type,
      item.severity,
      item.status,
      item.file,
      item.lines || '',
      item.churnScore,
      item.identifiedAt,
      item.waiver ? 'Yes' : 'No',
    ]);

    return [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  }
}
