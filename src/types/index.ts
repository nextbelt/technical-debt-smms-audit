/**
 * Core type definitions for the Technical Debt Control System
 */

export enum DebtType {
  ARCHITECTURAL = 'ARCHITECTURAL',
  PERFORMANCE = 'PERFORMANCE',
  SECURITY = 'SECURITY',
  MAINTAINABILITY = 'MAINTAINABILITY',
  TESTING = 'TESTING',
  DOCUMENTATION = 'DOCUMENTATION',
  OPERATIONAL = 'OPERATIONAL',
}

export enum DebtSeverity {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
  INFO = 'INFO',
}

export enum DebtStatus {
  IDENTIFIED = 'IDENTIFIED',
  ACCEPTED = 'ACCEPTED',
  REMEDIATING = 'REMEDIATING',
  RESOLVED = 'RESOLVED',
  WAIVED = 'WAIVED',
}

export interface DebtFingerprint {
  type: DebtType;
  file: string;
  startLine: number;
  endLine?: number;
  hash: string; // SHA-256 of normalized code
}

export interface Waiver {
  approver: string;
  approverEmail: string;
  rationale: string;
  ttl: string; // ISO 8601 date
  issuedAt: string; // ISO 8601 date
  ticketUrl?: string;
}

export interface RemediationPlan {
  proposedBy: 'ai-advisor' | 'manual';
  plan: string;
  estimatedEffort: string;
  tests: string[];
  implementationSteps?: string[];
}

export interface DebtItem {
  fingerprint: string; // Unique identifier
  type: DebtType;
  severity: DebtSeverity;
  file: string;
  startLine: number;
  endLine?: number;
  lines?: number;
  churnScore: number; // 0-100
  description: string;
  identifiedAt: string; // ISO 8601 date
  status: DebtStatus;
  waiver: Waiver | null;
  remediation?: RemediationPlan;
  metadata?: Record<string, unknown>;
}

export interface CodeSmell {
  type: string;
  severity: DebtSeverity;
  file: string;
  startLine: number;
  endLine?: number;
  description: string;
  metrics?: Record<string, number | string>;
}

export interface CoverageMetrics {
  lines: number;
  statements: number;
  functions: number;
  branches: number;
}

export interface BaselineMetrics {
  coverage: CoverageMetrics;
  debtCount: number;
  debtByType: Record<DebtType, number>;
  debtBySeverity: Record<DebtSeverity, number>;
  totalLines: number;
  measuredAt: string; // ISO 8601 date
  commit: string;
}

export interface RatchetResult {
  passed: boolean;
  metrics: {
    current: BaselineMetrics;
    baseline: BaselineMetrics;
  };
  violations: RatchetViolation[];
  improvements: string[];
}

export interface RatchetViolation {
  type: 'COVERAGE_DROP' | 'NEW_DEBT' | 'EXPIRED_WAIVER' | 'SEVERITY_INCREASE';
  description: string;
  severity: DebtSeverity;
  details: Record<string, unknown>;
}

export interface ScanResult {
  smells: CodeSmell[];
  metrics: {
    totalFiles: number;
    totalLines: number;
    avgComplexity: number;
    hotspots: FileHotspot[];
  };
  scannedAt: string;
}

export interface FileHotspot {
  file: string;
  churnScore: number;
  commitCount: number;
  lastModified: string;
  debtCount: number;
}

export interface TDCSConfig {
  version?: string;
  targetPath?: string;
  thresholds: {
    maxFileLines: number;
    maxFunctionLines: number;
    maxCognitiveComplexity: number;
    minCoverage: CoverageMetrics;
  };
  rules: {
    enforceRatchet: boolean;
    requireWaivers: boolean;
    autoEscalateHotspots: boolean;
  };
  scanner: {
    excludePatterns: string[];
    includePatterns: string[];
    languages: string[];
  };
  registry: {
    path: string;
    backupEnabled: boolean;
  };
}
