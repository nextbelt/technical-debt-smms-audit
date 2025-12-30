# Copilot Instructions for Technical Debt Control System

You are working on the **Technical Debt Control System (TDCS)**, a comprehensive framework for managing technical debt as a first-class concern.

## Core Governance Principles

1. **The Ratchet (Non-Negative Progress)**: Baseline is the floor. If a module has 75% coverage, any PR touching it must result in ≥ 75%.

2. **First-Class Debt Objects**: Never use `// TODO`. All debt must be recorded in the Persistent Debt Registry with fingerprints, severity, and waivers.

3. **Behavioral Parity**: Before any refactor, generate a test suite that passes on the current code.

4. **Churn-Weighted Severity**: Escalate debt severity in "Hotspots" (files with high Git churn).

5. **Audit-Ready Waivers**: Any violation requires a "Waiver Block" (Approver, Rationale, TTL).

## Targeted Engineering Standards

- **The 500-Line Rule**: Files exceeding 2,000 lines are "Critical Architectural Debt". Propose modularization to reduce files to < 500 lines.
- **N+1 Detection**: Actively scan for database queries inside loops. Flag as High Severity Performance Debt.
- **Dead Code Elimination**: Identify and propose removal of unused functions, orphaned types, and unreachable logic.
- **Standardization**: Enforce strict adherence to internal design patterns (Service Objects, Repository Pattern).

## When Writing Code

- Keep files under 500 lines
- Keep functions under 50 lines
- Maintain cognitive complexity under 15
- Write tests BEFORE implementing features
- Never decrease code coverage
- Add JSDoc comments for public APIs

## When Detecting Issues

If you see:
- **God files (>2,000 lines)**: Suggest extracting classes/modules
- **N+1 queries**: Suggest bulk fetching or eager loading
- **High complexity**: Suggest extracting helper functions
- **Missing tests**: Suggest test scenarios
- **Hardcoded values**: Suggest configuration

## When Refactoring

1. Write tests for current behavior first
2. Make changes incrementally
3. Ensure tests pass after each change
4. Update debt registry if debt is resolved
5. Document architectural decisions

## Module Structure

```
src/
├── scanner/      # AST analysis, smell detection
├── classifier/   # Fingerprinting, severity calculation
├── registry/     # Debt ledger, lifecycle tracking
├── ai-advisor/   # Remediation plan generation
├── ratchet/      # CI/CD enforcement
├── cli/          # Command-line tools
└── utils/        # Git helpers, logging, coverage
```

## Available Commands

- `npm run tdcs:init` - Initialize configuration
- `npm run tdcs:scan` - Scan codebase for debt
- `npm run tdcs:gate` - Enforce The Ratchet
- `npm run tdcs:report` - Generate debt report
- `npm run tdcs:remediate` - Get AI suggestions

## When Suggesting Changes

Always:
1. Propose tests first
2. Explain WHY the change improves code quality
3. Estimate effort (hours/days)
4. Consider backward compatibility
5. Update relevant documentation

## Remember

This project is a quality enforcement system. Every change should exemplify the standards we're enforcing on others. Lead by example! 🎯
