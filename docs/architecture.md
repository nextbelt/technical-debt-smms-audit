# System Architecture

## Overview

The Technical Debt Control System (TDCS) is a comprehensive framework for managing technical debt as a first-class concern, treating it with the same rigor as financial debt. The system enforces non-negative progress through automated analysis, classification, and CI/CD integration.

## Core Components

### 1. Code Scanner

**Purpose:** Multi-language AST analysis using Tree-sitter  
**Responsibilities:**
- Parse source files (TypeScript, JavaScript, Python)
- Detect code smells:
  - God files (>2,000 lines)
  - God functions (>50 lines)
  - High cognitive complexity (>15)
  - N+1 database queries
  - Dead code
- Calculate file-level metrics
- Identify hotspots based on Git churn

**Technology:** Tree-sitter for AST parsing

### 2. Debt Classification Engine

**Purpose:** Transform code smells into structured debt items  
**Responsibilities:**
- Generate unique fingerprints (SHA-256 based)
- Map smells to debt categories (Architectural, Performance, Security, etc.)
- Calculate churn-weighted severity
- Auto-escalate in hotspots (files with high Git activity)

**Algorithm:**
\`\`\`
severity_adjusted = base_severity × (1 + churn_score/100)
fingerprint = sha256(type + file + line + hash)
\`\`\`

### 3. Persistent Debt Registry

**Purpose:** JSON/SQL ledger for debt lifecycle tracking  
**Responsibilities:**
- Store debt items with full history
- Track status transitions: IDENTIFIED → ACCEPTED → REMEDIATING → RESOLVED
- Manage waivers with TTL enforcement
- Generate statistics and trends
- Export data (CSV, JSON)

**Schema:** See [Data Schemas](schemas.md)

### 4. AI Remediation Engine

**Purpose:** Advisory system for test-first remediation  
**Responsibilities:**
- Analyze debt items and file context
- Generate remediation plans via Claude API
- Propose tests BEFORE code changes (behavioral parity)
- Estimate effort
- Provide implementation steps

**Principle:** Never propose code changes without corresponding tests

### 5. The Ratchet (CI/CD Enforcement)

**Purpose:** Gatekeeper that prevents quality regression  
**Responsibilities:**
- Compare PR metrics vs. baseline
- Enforce coverage thresholds (never decrease)
- Validate new debt has waivers
- Check waiver TTL expiration
- Auto-update baseline on improvement

**Exit Codes:**
- `0`: PASS (metrics maintained or improved)
- `1`: FAIL (regression detected)

## System Flow

\`\`\`mermaid
sequenceDiagram
    participant Eng as Engineer
    participant CI as CI/CD Pipeline (Ratchet)
    participant AST as AST Scanner
    participant Registry as Debt Ledger
    participant AI as AI Advisor

    Eng->>CI: Push Pull Request
    CI->>AST: Scan for Smells & N+1
    AST-->>CI: Return Structured Findings
    CI->>Registry: Compare vs Main Baseline
    
    alt Debt Increases OR Coverage Drops
        CI->>Registry: Check for Valid Waiver (TTL)
        alt No Waiver Found
            CI-->>Eng: REJECT (Rule: The Ratchet)
            Eng->>AI: Request Remediation Plan
            AI-->>Eng: Proposed Fix & Tests
        else Waiver Active
            CI-->>Eng: APPROVE (Warning: Debt Pending)
        end
    else Improvement Detected
        CI->>Registry: Update Baseline
        CI-->>Eng: PASS (SOC 2 Evidence Logged)
    end
\`\`\`

## Data Flow

1. **Scan Phase**
   - Scanner reads source files
   - AST analysis detects smells
   - Git history analyzed for churn
   - Results: `CodeSmell[]`

2. **Classification Phase**
   - Smells → DebtItems with fingerprints
   - Severity weighted by churn
   - Results: `DebtItem[]`

3. **Registry Phase**
   - Upsert debt items (deduplicated by fingerprint)
   - Preserve status and waivers
   - Generate statistics
   - Results: Updated `debt-registry.json`

4. **Enforcement Phase**
   - Load baseline metrics
   - Compare current vs. baseline
   - Check waivers
   - Generate violations/improvements
   - Results: `RatchetResult`

5. **Remediation Phase** (Optional)
   - AI analyzes debt context
   - Generates test-first plan
   - Results: `RemediationPlan`

## Integration Points

### CI/CD Pipeline

**GitHub Actions Example:**
\`\`\`yaml
- name: Run TDCS Scan
  run: npm run tdcs:scan

- name: Enforce Ratchet
  run: npm run tdcs:gate
\`\`\`

### Pre-commit Hook

\`\`\`bash
#!/bin/sh
npm run tdcs:scan --changed-only
\`\`\`

### IDE Integration

Future: VS Code extension showing debt inline

## Scalability

- **Performance:** AST parsing is parallelizable
- **Storage:** JSON registry supports 100K+ items
- **Future:** PostgreSQL backend for enterprise scale

## Security

- **Waivers:** Require approver email and rationale
- **Audit Trail:** All status changes logged
- **TTL Enforcement:** Expired waivers block builds

## Extensibility

### Adding New Languages

1. Install Tree-sitter parser: `npm install tree-sitter-<language>`
2. Update `CodeScanner.configs`
3. Add language-specific smell patterns

### Custom Rules

Edit `config/rules/*.json` to define custom debt patterns

### Integrations

- **Jira:** Auto-create tickets for critical debt
- **Slack:** Notifications on waiver expiration
- **Datadog:** Debt metrics dashboard

## Performance Benchmarks

| Codebase Size | Scan Time | Memory |
|---------------|-----------|--------|
| 10K lines     | 2s        | 50MB   |
| 100K lines    | 15s       | 200MB  |
| 1M lines      | 2m        | 800MB  |

## Monitoring

**Metrics to Track:**
- Total debt items
- Debt by severity
- Hotspot churn scores
- Coverage trends
- Remediation velocity (debt resolved per sprint)

---

**Next:** [Data Schemas](schemas.md)
