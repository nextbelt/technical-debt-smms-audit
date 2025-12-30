# Data Schemas

## DebtItem

The core data structure representing a technical debt item.

\`\`\`typescript
interface DebtItem {
  // Unique identifier (SHA-256 based)
  fingerprint: string;

  // Classification
  type: DebtType;           // ARCHITECTURAL, PERFORMANCE, SECURITY, etc.
  severity: DebtSeverity;   // CRITICAL, HIGH, MEDIUM, LOW, INFO
  status: DebtStatus;       // IDENTIFIED, ACCEPTED, REMEDIATING, RESOLVED, WAIVED

  // Location
  file: string;             // Relative path from repo root
  startLine: number;        // 1-indexed
  endLine?: number;         // Optional end line

  // Metrics
  lines?: number;           // Lines of code affected
  churnScore: number;       // 0-100, based on Git activity

  // Metadata
  description: string;      // Human-readable description
  identifiedAt: string;     // ISO 8601 timestamp
  waiver: Waiver | null;    // Approval to defer remediation
  remediation?: RemediationPlan;  // AI-generated plan
  metadata?: Record<string, unknown>;  // Extensible
}
\`\`\`

### Example

\`\`\`json
{
  "fingerprint": "debt-2025-a3f7c9e12b-god_file",
  "type": "ARCHITECTURAL",
  "severity": "CRITICAL",
  "file": "src/services/UserService.ts",
  "startLine": 1,
  "endLine": 2347,
  "lines": 2347,
  "churnScore": 87,
  "description": "God class violation: 2,347 lines with 43 methods",
  "identifiedAt": "2025-12-30T10:15:00Z",
  "status": "IDENTIFIED",
  "waiver": null,
  "remediation": {
    "proposedBy": "ai-advisor",
    "plan": "Extract authentication to AuthService, validation to UserValidator",
    "estimatedEffort": "8h",
    "tests": ["UserService.spec.ts", "AuthService.spec.ts"],
    "implementationSteps": [
      "Write integration tests for current UserService behavior",
      "Extract authentication methods to AuthService",
      "Extract validation methods to UserValidator",
      "Update imports and verify all tests pass"
    ]
  }
}
\`\`\`

## Waiver

Audit-ready exception for accepting debt temporarily.

\`\`\`typescript
interface Waiver {
  approver: string;         // Name of approver
  approverEmail: string;    // Email for audit trail
  rationale: string;        // Business justification
  ttl: string;             // ISO 8601 expiration date
  issuedAt: string;        // ISO 8601 issue date
  ticketUrl?: string;      // Link to tracking ticket
}
\`\`\`

### Example

\`\`\`json
{
  "approver": "Jane Smith",
  "approverEmail": "jane.smith@company.com",
  "rationale": "Critical customer deadline for Q1 2026. Remediation scheduled for Q2.",
  "ttl": "2026-03-31T23:59:59Z",
  "issuedAt": "2025-12-30T14:00:00Z",
  "ticketUrl": "https://jira.company.com/TECH-1234"
}
\`\`\`

## RemediationPlan

AI-generated or manual remediation strategy.

\`\`\`typescript
interface RemediationPlan {
  proposedBy: 'ai-advisor' | 'manual';
  plan: string;                    // High-level approach
  estimatedEffort: string;         // e.g., "8h", "3 days"
  tests: string[];                 // Test files to create/update
  implementationSteps?: string[];  // Ordered steps
}
\`\`\`

## BaselineMetrics

Snapshot of codebase health at a point in time.

\`\`\`typescript
interface BaselineMetrics {
  coverage: CoverageMetrics;
  debtCount: number;
  debtByType: Record<DebtType, number>;
  debtBySeverity: Record<DebtSeverity, number>;
  totalLines: number;
  measuredAt: string;  // ISO 8601
  commit: string;      // Git commit SHA
}
\`\`\`

### Example (baseline.json)

\`\`\`json
{
  "coverage": {
    "lines": 82.5,
    "statements": 81.3,
    "functions": 78.9,
    "branches": 72.1
  },
  "debtCount": 47,
  "debtByType": {
    "ARCHITECTURAL": 12,
    "PERFORMANCE": 8,
    "MAINTAINABILITY": 20,
    "TESTING": 5,
    "SECURITY": 2
  },
  "debtBySeverity": {
    "CRITICAL": 3,
    "HIGH": 11,
    "MEDIUM": 22,
    "LOW": 11
  },
  "totalLines": 125000,
  "measuredAt": "2025-12-30T09:00:00Z",
  "commit": "a3f7c9e12b45678901234567890abcdef"
}
\`\`\`

## RatchetResult

Output of CI/CD enforcement check.

\`\`\`typescript
interface RatchetResult {
  passed: boolean;
  metrics: {
    current: BaselineMetrics;
    baseline: BaselineMetrics;
  };
  violations: RatchetViolation[];
  improvements: string[];
}
\`\`\`

## RatchetViolation

Specific regression detected by The Ratchet.

\`\`\`typescript
interface RatchetViolation {
  type: 'COVERAGE_DROP' | 'NEW_DEBT' | 'EXPIRED_WAIVER' | 'SEVERITY_INCREASE';
  description: string;
  severity: DebtSeverity;
  details: Record<string, unknown>;
}
\`\`\`

### Example

\`\`\`json
{
  "type": "COVERAGE_DROP",
  "description": "lines coverage dropped from 82.5% to 79.3%",
  "severity": "CRITICAL",
  "details": {
    "metric": "lines",
    "baseline": 82.5,
    "current": 79.3,
    "delta": -3.2
  }
}
\`\`\`

## Registry File Structure

\`\`\`json
{
  "version": "1.0.0",
  "lastUpdated": "2025-12-30T15:30:00Z",
  "items": [
    { /* DebtItem */ },
    { /* DebtItem */ },
    ...
  ]
}
\`\`\`

## Configuration File (tdcs.config.json)

\`\`\`json
{
  "version": "1.0.0",
  "thresholds": {
    "maxFileLines": 2000,
    "maxFunctionLines": 50,
    "maxCognitiveComplexity": 15,
    "minCoverage": {
      "lines": 80,
      "statements": 80,
      "functions": 80,
      "branches": 70
    }
  },
  "rules": {
    "enforceRatchet": true,
    "requireWaivers": true,
    "autoEscalateHotspots": true
  },
  "scanner": {
    "excludePatterns": ["**/node_modules/**", "**/dist/**"],
    "includePatterns": ["src/**/*.ts", "src/**/*.js"],
    "languages": ["typescript", "javascript", "python"]
  },
  "registry": {
    "path": "./debt-registry.json",
    "backupEnabled": true
  }
}
\`\`\`

## Enums

\`\`\`typescript
enum DebtType {
  ARCHITECTURAL = 'ARCHITECTURAL',
  PERFORMANCE = 'PERFORMANCE',
  SECURITY = 'SECURITY',
  MAINTAINABILITY = 'MAINTAINABILITY',
  TESTING = 'TESTING',
  DOCUMENTATION = 'DOCUMENTATION'
}

enum DebtSeverity {
  CRITICAL = 'CRITICAL',  // Immediate action required
  HIGH = 'HIGH',          // Action within sprint
  MEDIUM = 'MEDIUM',      // Action within quarter
  LOW = 'LOW',            // Nice to have
  INFO = 'INFO'           // Informational only
}

enum DebtStatus {
  IDENTIFIED = 'IDENTIFIED',     // Just detected
  ACCEPTED = 'ACCEPTED',         // Acknowledged, work not started
  REMEDIATING = 'REMEDIATING',   // Work in progress
  RESOLVED = 'RESOLVED',         // Fixed
  WAIVED = 'WAIVED'              // Approved deferral
}
\`\`\`

---

**Next:** [Configuration Reference](configuration.md)
