/**
 * Persistent Debt Registry
 * JSON/SQL ledger for tracking debt lifecycle: IDENTIFIED → ACCEPTED → REMEDIATING → RESOLVED
 */

import { readFileSync, writeFileSync, existsSync, renameSync, unlinkSync } from 'fs';
import { DebtItem, DebtStatus, DebtType, DebtSeverity, Waiver } from '../types';
import { Logger } from '../utils/logger';
import * as path from 'path';

const logger = new Logger('DebtRegistry');

export interface RegistryStats {
  totalDebt: number;
  byStatus: Record<DebtStatus, number>;
  byType: Record<DebtType, number>;
  bySeverity: Record<DebtSeverity, number>;
  topHotspots: Array<{ file: string; debtCount: number; totalChurn: number; heatScore: number }>;
}

/**
 * Similarity match result for fingerprint drift detection
 */
interface SimilarityMatch {
  existingFingerprint: string;
  existingItem: DebtItem;
  similarity: number;
  reason: string;
}

export class DebtRegistry {
  private registryPath: string;
  private items: Map<string, DebtItem>;
  private backupEnabled: boolean;
  private lockFile: string;
  private freshScan: boolean;

  constructor(registryPath: string = './debt-registry.json', backupEnabled: boolean = true, freshScan: boolean = false) {
    this.registryPath = registryPath;
    this.backupEnabled = backupEnabled;
    this.freshScan = freshScan;
    this.lockFile = `${registryPath}.lock`;
    this.items = new Map();
    
    if (freshScan) {
      logger.info('Fresh scan mode: skipping registry load and drift detection');
    } else {
      this.load();
    }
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
   * Acquire simple file lock (prevents concurrent writes)
   */
  private acquireLock(): boolean {
    try {
      if (existsSync(this.lockFile)) {
        const lockData = readFileSync(this.lockFile, 'utf-8');
        const lockTime = parseInt(lockData, 10);
        // Stale lock detection (> 60 seconds old)
        if (Date.now() - lockTime > 60000) {
          unlinkSync(this.lockFile);
          logger.warn('Removed stale lock file');
        } else {
          return false;
        }
      }
      writeFileSync(this.lockFile, Date.now().toString());
      return true;
    } catch (error) {
      logger.error(`Failed to acquire lock: ${error}`);
      return false;
    }
  }

  /**
   * Release file lock
   */
  private releaseLock(): void {
    try {
      if (existsSync(this.lockFile)) {
        unlinkSync(this.lockFile);
      }
    } catch (error) {
      logger.error(`Failed to release lock: ${error}`);
    }
  }

  /**
   * Save registry to disk with atomic write (transactional integrity)
   */
  save(): void {
    const maxRetries = 3;
    let retries = 0;

    while (retries < maxRetries) {
      if (!this.acquireLock()) {
        retries++;
        logger.warn(`Registry locked, retry ${retries}/${maxRetries}`);
        // Simple backoff
        const waitMs = 100 * Math.pow(2, retries);
        const start = Date.now();
        while (Date.now() - start < waitMs) {
          // Spin wait (sync context)
        }
        continue;
      }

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

        // ATOMIC WRITE: Write to temp file, then rename
        const tempPath = `${this.registryPath}.tmp.${process.pid}`;
        writeFileSync(tempPath, JSON.stringify(data, null, 2));
        
        // Atomic rename (on same filesystem)
        renameSync(tempPath, this.registryPath);
        
        logger.info(`Saved ${this.items.size} debt items to registry (atomic)`);
        this.releaseLock();
        return;
      } catch (error) {
        logger.error(`Failed to save registry: ${error}`);
        this.releaseLock();
        throw error;
      }
    }

    throw new Error('Failed to acquire registry lock after max retries');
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
    } else if (!this.freshScan) {
      // FINGERPRINT DRIFT DETECTION (skipped in fresh scan mode)
      // Check if this might be a moved/renamed version of existing debt
      const similarMatch = this.findSimilarDebt(item);
      if (similarMatch && similarMatch.similarity >= 0.75) {
        logger.info(
          `Fingerprint drift detected: ${similarMatch.reason}. ` +
          `Linking ${item.fingerprint.slice(0, 12)} to ${similarMatch.existingFingerprint.slice(0, 12)}`
        );
        
        // Preserve history from similar item
        const oldItem = similarMatch.existingItem;
        if (oldItem.waiver) {
          item.waiver = oldItem.waiver;
          item.status = oldItem.status;
          logger.info(`Preserved waiver from drifted fingerprint`);
        }
        
        // Mark old item as resolved (it's been "moved")
        oldItem.status = DebtStatus.RESOLVED;
        this.items.set(oldItem.fingerprint, oldItem);
      }
    }

    this.items.set(item.fingerprint, item);
    logger.debug(`Upserted debt item: ${item.fingerprint}`);
  }

  /**
   * Find similar debt items (fingerprint drift detection)
   * Uses file basename + debt type + line range proximity
   */
  private findSimilarDebt(newItem: DebtItem): SimilarityMatch | null {
    const newBasename = path.basename(newItem.file);
    const newLineStart = newItem.startLine || 0;
    const newLineEnd = newItem.endLine || newLineStart;
    const newLineCount = newLineEnd - newLineStart;

    let bestMatch: SimilarityMatch | null = null;
    let highestSimilarity = 0;

    for (const [fingerprint, existing] of this.items.entries()) {
      // Skip resolved items and same fingerprint
      if (existing.status === DebtStatus.RESOLVED) continue;
      if (fingerprint === newItem.fingerprint) continue;

      // Must be same debt type
      if (existing.type !== newItem.type) continue;

      let similarity = 0;
      const reasons: string[] = [];

      // Same filename (even if path changed) = strong signal
      const existingBasename = path.basename(existing.file);
      if (existingBasename === newBasename) {
        similarity += 0.4;
        reasons.push('same filename');
      }

      // Same or similar line range = medium signal
      const existingLineStart = existing.startLine || 0;
      const existingLineEnd = existing.endLine || existingLineStart;
      const existingLineCount = existingLineEnd - existingLineStart;

      if (Math.abs(existingLineCount - newLineCount) <= 5) {
        similarity += 0.2;
        reasons.push('similar size');
      }

      if (Math.abs(existingLineStart - newLineStart) <= 20) {
        similarity += 0.2;
        reasons.push('similar location');
      }

      // Same description content = strong signal
      if (existing.description && newItem.description) {
        const existingWords = new Set(existing.description.toLowerCase().split(/\s+/));
        const newWords = new Set(newItem.description.toLowerCase().split(/\s+/));
        const intersection = [...existingWords].filter(w => newWords.has(w));
        const descSimilarity = intersection.length / Math.max(existingWords.size, newWords.size);
        
        if (descSimilarity > 0.5) {
          similarity += 0.2 * descSimilarity;
          reasons.push('similar description');
        }
      }

      if (similarity > highestSimilarity && similarity >= 0.6) {
        highestSimilarity = similarity;
        bestMatch = {
          existingFingerprint: fingerprint,
          existingItem: existing,
          similarity,
          reason: reasons.join(', '),
        };
      }
    }

    return bestMatch;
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
   * Calculate debt score for a single item
   * Expired waivers automatically double the score (forcing developers to address them)
   */
  calculateDebtScore(item: DebtItem): number {
    // Base score from severity
    const severityWeights: Record<DebtSeverity, number> = {
      [DebtSeverity.CRITICAL]: 100,
      [DebtSeverity.HIGH]: 50,
      [DebtSeverity.MEDIUM]: 20,
      [DebtSeverity.LOW]: 5,
      [DebtSeverity.INFO]: 1,
    };

    let score = severityWeights[item.severity] || 10;

    // Churn multiplier (0-100 -> 1.0-2.0)
    const churnMultiplier = 1 + (item.churnScore / 100);
    score *= churnMultiplier;

    // WAIVER ESCALATION: Expired waivers double the score
    if (item.waiver) {
      const ttl = new Date(item.waiver.ttl);
      if (ttl < new Date()) {
        score *= 2;
        logger.debug(`Expired waiver escalation applied to ${item.fingerprint.slice(0, 12)}`);
      }
    }

    return Math.round(score);
  }

  /**
   * Get total debt score for the entire registry
   */
  getTotalDebtScore(): number {
    return this.getAll()
      .filter(item => item.status !== DebtStatus.RESOLVED)
      .reduce((sum, item) => sum + this.calculateDebtScore(item), 0);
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
      [DebtType.OPERATIONAL]: 0,
    };

    const bySeverity: Record<DebtSeverity, number> = {
      [DebtSeverity.CRITICAL]: 0,
      [DebtSeverity.HIGH]: 0,
      [DebtSeverity.MEDIUM]: 0,
      [DebtSeverity.LOW]: 0,
      [DebtSeverity.INFO]: 0,
    };

    const fileDebt = new Map<string, { count: number; churn: number; score: number }>();

    for (const item of all) {
      byStatus[item.status]++;
      byType[item.type]++;
      bySeverity[item.severity]++;

      const current = fileDebt.get(item.file) || { count: 0, churn: 0, score: 0 };
      fileDebt.set(item.file, {
        count: current.count + 1,
        churn: current.churn + item.churnScore,
        score: current.score + this.calculateDebtScore(item),
      });
    }

    // HOTSPOT HEATMAP: Heat = debtCount × avgChurn × totalScore
    // This identifies where technical debt creates the most "drag" on velocity
    const topHotspots = Array.from(fileDebt.entries())
      .map(([file, data]) => {
        const avgChurn = data.count > 0 ? data.churn / data.count : 0;
        const heatScore = data.count * avgChurn * (1 + data.score / 100);
        return { 
          file, 
          debtCount: data.count, 
          totalChurn: data.churn,
          heatScore: Math.round(heatScore)
        };
      })
      .sort((a, b) => b.heatScore - a.heatScore)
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
