# Implementation Roadmap

## Phase 1: Visibility & Baselines (The Sensor) ✅

**Goal:** Establish baseline metrics and visibility into current technical debt

**Duration:** 2-3 weeks

### Week 1: Core Infrastructure
- [x] Set up project structure
- [x] Implement TypeScript configuration
- [x] Create core type definitions
- [x] Set up linting and formatting
- [x] Configure testing framework (Jest)

### Week 2: Scanner & Classifier
- [x] Implement AST scanner with Tree-sitter
- [x] Create code smell detection rules:
  - God files (>2,000 lines)
  - God functions (>50 lines)
  - High complexity (>15)
  - N+1 queries
  - Dead code
- [x] Implement debt classification engine
- [x] Create fingerprinting system
- [x] Integrate Git churn scoring

### Week 3: Registry & Reporting
- [x] Build persistent debt registry (JSON)
- [x] Implement lifecycle tracking
- [x] Create CLI for initialization
- [x] Create CLI for scanning
- [x] Build report generator (Markdown, CSV, JSON)
- [x] Generate initial baseline

**Deliverables:**
- ✅ Working scanner that detects 5+ smell types
- ✅ Debt registry with lifecycle management
- ✅ Initial baseline metrics
- ✅ CLI tools for scanning and reporting

---

## Phase 2: Enforcement (The Ratchet) 🔄

**Goal:** Prevent quality regression through CI/CD integration

**Duration:** 2-3 weeks

### Week 4: Ratchet Implementation
- [x] Build coverage comparison logic
- [x] Implement debt count enforcement
- [x] Create waiver validation system
- [x] Build CI gate script
- [ ] Test with sample PRs

### Week 5: CI/CD Integration
- [ ] Create GitHub Actions workflow
- [ ] Create GitLab CI template
- [ ] Implement PR comment bot
- [ ] Add auto-baseline updates
- [ ] Create enforcement dashboard

### Week 6: Testing & Refinement
- [ ] Write integration tests
- [ ] Test enforcement edge cases
- [ ] Optimize performance
- [ ] Document CI/CD setup
- [ ] Create onboarding guide

**Deliverables:**
- [ ] Working Ratchet in CI/CD
- [ ] PR bot that comments on violations
- [ ] Auto-updating baselines
- [ ] GitHub Actions + GitLab CI templates
- [ ] Integration test suite

---

## Phase 3: Governance (SOC 2 Evidence Generation) ⏳

**Goal:** Provide audit trails and compliance reporting for governance

**Duration:** 3-4 weeks

### Week 7-8: AI Remediation Engine
- [x] Integrate Claude API
- [x] Create prompt templates
- [x] Implement test-first plan generation
- [ ] Build interactive remediation CLI
- [ ] Add effort estimation model

### Week 9: Audit, Compliance & HTML Visualization
- [x] **HTML Visualization Engine:** Interactive dashboard with Chart.js and Tailwind CSS
  - Executive Summary cards with key metrics
  - Visual "Ratchet" metrics (coverage and debt trend charts)
  - Interactive Debt Explorer with filtering
  - Hotspot Heatmap navigation
  - Audit-ready formatting for SOC 2 compliance
- [x] CLI command: `npm run tdcs:report -- --format html --output reports/debt-dashboard.html`
- [x] CI/CD integration: HTML reports stored as artifacts
- [ ] Generate SOC 2 evidence reports
- [ ] Create historical trend analysis (from snapshot files)
- [ ] Build compliance dashboard
- [ ] Implement waiver audit logs
- [ ] Create executive summary reports

### Week 10: Advanced Features
- [ ] SQL backend option (PostgreSQL)
- [ ] Multi-repo support
- [ ] Custom rule engine
- [ ] Jira integration
- [ ] Slack notifications

**Deliverables:**
- [ ] AI remediation advisor
- [ ] SOC 2 audit reports
- [ ] Historical trend analysis
- [ ] Executive dashboards
- [ ] Enterprise features (SQL, integrations)

---

## Future Enhancements (Phase 4+)

### IDE Integration
- [ ] VS Code extension
  - Inline debt annotations
  - Quick-fix suggestions from AI
  - Debt item navigation
  - Real-time churn scoring

### Advanced Analytics
- [ ] Debt velocity metrics (items resolved/week)
- [ ] Predictive hotspot detection (ML-based)
- [ ] Cost estimation (debt → developer hours)
- [ ] Team performance dashboards

### Enterprise Features
- [ ] Multi-tenant support
- [ ] Role-based access control (RBAC)
- [ ] Custom approval workflows
- [ ] Integration hub (Jira, Azure DevOps, Linear)
- [ ] Datadog/Grafana dashboards

### Language Support Expansion
- [ ] Java/Kotlin
- [ ] Go
- [ ] Rust
- [ ] C#/.NET
- [ ] Ruby
- [ ] PHP

### Advanced Debt Detection
- [ ] Security vulnerability scanning
- [ ] Dependency debt (outdated packages)
- [ ] Architecture violation detection
- [ ] Duplicate code detection (clone detection)
- [ ] API contract violations

---

## Milestones

| Milestone | Target Date | Status |
|-----------|-------------|--------|
| **Phase 1 Complete** | Week 3 | ✅ Done |
| **Phase 2 Complete** | Week 6 | 🔄 In Progress |
| **Phase 3 Complete** | Week 10 | ⏳ Planned |
| **VS Code Extension** | Q2 2026 | ⏳ Planned |
| **Enterprise Release** | Q3 2026 | ⏳ Planned |

---

## Success Metrics

### Phase 1
- ✅ Baseline established for 100% of codebase
- ✅ All critical debt items identified
- ✅ Team trained on TDCS concepts

### Phase 2
- [ ] 0 regressions merged to main
- [ ] 100% waiver compliance
- [ ] < 5 min average CI time

### Phase 3
- [ ] SOC 2 audit passed
- [ ] 50% reduction in critical debt
- [ ] Executive visibility achieved

---

## Team Resources

### Required Skills
- **TypeScript:** Core implementation
- **AST/Compilers:** Scanner development
- **DevOps:** CI/CD integration
- **AI/ML:** Remediation engine
- **Data Visualization:** Dashboards

### Recommended Team Size
- **Phase 1:** 1-2 developers
- **Phase 2:** 2-3 developers + 1 DevOps
- **Phase 3:** 3-4 developers + 1 data engineer

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| **Performance issues** | Implement caching, parallel scanning |
| **False positives** | Tunable thresholds, waiver system |
| **Developer resistance** | Gradual rollout, AI assistance |
| **CI overhead** | Incremental scans, baseline caching |
| **Language limitations** | Pluggable architecture for new parsers |

---

**Next:** Review [Architecture](architecture.md) and [Data Schemas](schemas.md)
