# Technical Debt Control System (TDCS)

> **A comprehensive system for managing, tracking, and enforcing technical debt as a financial ledger**

## 🎯 Mission
Build and enforce a Technical Debt Control System that treats code quality as a financial ledger, ensuring **non-negative progress** through automated enforcement and visibility.

## 🏛️ Core Governance Principles

### 1. The Ratchet (Non-Negative Progress)
**Baseline is the floor.** If a module has 75% coverage, any PR touching it must result in ≥ 75%.

### 2. First-Class Debt Objects
**Never use `// TODO`.** All debt must be recorded in the Persistent Debt Registry with:
- Unique fingerprint
- Severity classification
- Churn weighting
- Remediation plan

### 3. Behavioral Parity
**Test-first refactoring.** Before any refactor, generate a test suite that passes on the current code.

### 4. Churn-Weighted Severity
**Escalate in hotspots.** Debt severity increases in files with high Git churn.

### 5. Audit-Ready Waivers
**Explicit exceptions.** Any violation requires a "Waiver Block" with:
- Approver
- Rationale
- TTL (Time-To-Live)

## 🔍 Targeted Engineering Standards

| Standard | Threshold | Action |
|----------|-----------|--------|
| **The 500-Line Rule** | > 2,000 lines | Critical Architectural Debt - propose modularization to < 500 lines |
| **N+1 Detection** | DB queries in loops | High Severity Performance Debt |
| **Dead Code** | Unused functions/types | Propose removal |
| **Code Coverage** | < Baseline | Reject PR (The Ratchet) |
| **Cognitive Complexity** | > 15 | Refactor required |

## 📁 Project Structure

```
technical-debt/
├── src/
│   ├── scanner/           # Multi-language AST analysis
│   ├── classifier/        # Debt classification & fingerprinting
│   ├── registry/          # Persistent debt ledger
│   ├── ai-advisor/        # Remediation proposals
│   ├── ratchet/           # CI/CD enforcement
│   └── types/             # TypeScript definitions
├── config/
│   ├── tdcs.config.json   # System configuration
│   └── rules/             # Debt detection rules
├── scripts/
│   ├── ci-gate.sh         # The Gatekeeper script
│   └── generate-report.ts # SOC 2 evidence
├── docs/
│   ├── architecture.md    # System design
│   ├── schemas.md         # Data structures
│   └── roadmap.md         # Implementation phases
└── tests/
    └── integration/       # End-to-end tests
```

## 🔄 System Architecture

```mermaid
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
```

## 🚀 Quick Start

### Installation
```bash
npm install
npm run build
```

### Initialize Registry
```bash
npm run tdcs:init
```

### Scan Codebase
```bash
npm run tdcs:scan
```

### Run in CI/CD
```bash
npm run tdcs:gate
```

## 📋 Roadmap

### Phase 1: Visibility & Baselines (The Sensor)
- ✅ Establish baseline metrics
- ✅ AST scanner implementation
- ✅ Debt registry schema
- ✅ Initial fingerprinting

### Phase 2: Enforcement (The Ratchet)
- 🔄 CI/CD integration
- 🔄 Coverage delta checks
- 🔄 Waiver validation
- 🔄 Automated PR comments

### Phase 3: Governance (SOC 2 Evidence Generation)
- ⏳ Audit trail generation
- ⏳ Compliance reporting
- ⏳ Historical trend analysis
- ⏳ Executive dashboards

## 📊 Example Debt Item

```json
{
  "fingerprint": "debt-2025-001-god-class-userservice",
  "type": "ARCHITECTURAL",
  "severity": "CRITICAL",
  "file": "src/services/UserService.ts",
  "lines": 2347,
  "churnScore": 87,
  "description": "God class violation: 2,347 lines with 43 methods",
  "identifiedAt": "2025-12-30T10:15:00Z",
  "status": "IDENTIFIED",
  "waiver": null,
  "remediation": {
    "proposedBy": "ai-advisor",
    "plan": "Extract authentication logic to AuthService, extract validation to UserValidator",
    "estimatedEffort": "8h",
    "tests": ["UserService.spec.ts", "AuthService.spec.ts"]
  }
}
```

## 🛡️ The Gatekeeper

The CI/CD enforcement layer that prevents quality regression:

1. **Coverage Check**: Ensures coverage never decreases
2. **Debt Validation**: New debt requires waivers
3. **TTL Enforcement**: Expired waivers fail the build
4. **Baseline Update**: Improvements update the floor

## 📚 Documentation

- [Architecture Guide](docs/architecture.md)
- [Data Schemas](docs/schemas.md)
- [Configuration Reference](docs/configuration.md)
- [Remediation Patterns](docs/remediation-patterns.md)

## 🤝 Contributing

All contributions must:
1. Pass The Ratchet (maintain or improve metrics)
2. Include tests (behavioral parity)
3. Update debt registry if applicable
4. Follow the 500-line rule

## 📄 License

MIT License - See LICENSE file for details

---

**Built with ❤️ for engineering excellence**
