# MCP Orchestrator Execution Summary

**Total Execution Time:** 267.30s
**Total Files Processed:** 5860
**Total Smells Found:** 5104
**Total Debt Items:** 32038
**Cross-Stack Correlations:** 305

## Worker Results

### Security & Compliance Agent
- Files: 795
- Smells: 4569
- Debt Items: 4569
- Execution Time: 87.94s

### Backend Worker
- Files: 189
- Smells: 732
- Debt Items: 732
- Execution Time: 21.97s

### Schema Standardization Agent
- Files: 104
- Smells: 271
- Debt Items: 271
- Execution Time: 104.55s

### Frontend Worker
- Files: 347
- Smells: 2917
- Debt Items: 2917
- Execution Time: 21.65s

### Performance & Resource Agent
- Files: 955
- Smells: 7362
- Debt Items: 7362
- Execution Time: 157.49s

### Admin Dashboard Worker
- Files: 8
- Smells: 38
- Debt Items: 38
- Execution Time: 0.23s

### Dependency & Coupling Agent
- Files: 864
- Smells: 4613
- Debt Items: 4613
- Execution Time: 112.44s

### Test Quality Agent
- Files: 1084
- Smells: 4613
- Debt Items: 4613
- Execution Time: 30.23s

### Mobile Worker
- Files: 39
- Smells: 269
- Debt Items: 269
- Execution Time: 40.35s

### Documentation & Knowledge Agent
- Files: 898
- Smells: 4519
- Debt Items: 4519
- Execution Time: 25.25s

### Architecture Worker
- Files: 577
- Smells: 2135
- Debt Items: 2135
- Execution Time: 17.40s

## Cross-Stack Correlations

### DATA_FLOW (HIGH)
"seed_demo_tenants" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\scripts\seed_demo_tenants.py:473
- [Performance & Resource Agent] C:\Dev\SMMS\scripts\seed_demo_tenants.py:473
- [Dependency & Coupling Agent] C:\Dev\SMMS\scripts\seed_demo_tenants.py:473
- [Test Quality Agent] C:\Dev\SMMS\scripts\seed_demo_tenants.py:473
- [Documentation & Knowledge Agent] C:\Dev\SMMS\scripts\seed_demo_tenants.py:473
- [Architecture Worker] C:\Dev\SMMS\scripts\seed_demo_tenants.py:473

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"full_schema_compare" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\full_schema_compare.py:24
- [Performance & Resource Agent] C:\Dev\SMMS\backend\full_schema_compare.py:24
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\full_schema_compare.py:24
- [Test Quality Agent] C:\Dev\SMMS\backend\full_schema_compare.py:24
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\full_schema_compare.py:24
- [Architecture Worker] C:\Dev\SMMS\backend\full_schema_compare.py:24

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"_layout.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\_layout.backup.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\_layout.backup.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\_layout.backup.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\_layout.backup.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\_layout.backup.tsx:19

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"work-orders.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\work-orders.backup.tsx:165

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"tabs_layout.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\tabs_layout.backup.tsx:12
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\tabs_layout.backup.tsx:12
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\tabs_layout.backup.tsx:12
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\tabs_layout.backup.tsx:12
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\tabs_layout.backup.tsx:12

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"splashscreen.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\SplashScreen.backup.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\SplashScreen.backup.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\SplashScreen.backup.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\SplashScreen.backup.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\SplashScreen.backup.tsx:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"scan.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:58
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:133
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:58
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:133
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:58
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:133
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:58
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:133
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:14
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:58
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\scan.backup.tsx:133

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"moduletile.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\ModuleTile.backup.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\ModuleTile.backup.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\ModuleTile.backup.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\ModuleTile.backup.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\ModuleTile.backup.tsx:27

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"login.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:101
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:101
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:101
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:101
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:34
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\login.backup.tsx:101

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"log-downtime.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:175
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:175
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:175
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:175
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:91
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\log-downtime.backup.tsx:175

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"home.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\home.backup.tsx:20

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"floatingtabbar.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\FloatingTabBar.backup.tsx:10
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\FloatingTabBar.backup.tsx:10
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\FloatingTabBar.backup.tsx:10
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\FloatingTabBar.backup.tsx:10
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\FloatingTabBar.backup.tsx:10

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"create-work-order.backup" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Test Quality Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\backups\create-work-order.backup.tsx:17

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"_layout" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\_layout.tsx:79

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"scan" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\scan.tsx:57
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\scan.tsx:132
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\scan.tsx:57
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\scan.tsx:132
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\scan.tsx:57
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\scan.tsx:132
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\scan.tsx:57
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\scan.tsx:132
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\scan.tsx:13
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\scan.tsx:57
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\scan.tsx:132

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"login" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\login.tsx:118
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Login.tsx:27
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\pages\Login.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\login.tsx:118
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Login.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\login.tsx:118
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Login.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\login.tsx:118
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Login.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\login.tsx:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\login.tsx:118
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Login.tsx:27

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"log-downtime" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:185
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:185
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:185
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:185
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:91
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\log-downtime.tsx:185

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"create-work-order" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\create-work-order.tsx:16

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"assets" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\assets.tsx:34
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\assets.tsx:88
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\assets.tsx:34
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\assets.tsx:88
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\assets.tsx:34
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\assets.tsx:88
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\assets.tsx:34
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\assets.tsx:88
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\assets.tsx:34
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\assets.tsx:88

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ai-chat" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:182
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:182
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:182
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:182
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:87
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\ai-chat.tsx:182

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"smmsapi" has complexity issues across 8 layers (Security & Compliance Agent, Schema Standardization Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\api\smmsApi.ts:59
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Schema Standardization Agent] C:\Dev\SMMS\mobile\api\smmsApi.ts:59
- [Schema Standardization Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Schema Standardization Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Frontend Worker] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Frontend Worker] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\api\smmsApi.ts:59
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\api\smmsApi.ts:59
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Test Quality Agent] C:\Dev\SMMS\mobile\api\smmsApi.ts:59
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\api\smmsApi.ts:59
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Architecture Worker] C:\Dev\SMMS\mobile\api\smmsApi.ts:59
- [Architecture Worker] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15
- [Architecture Worker] C:\Dev\SMMS\frontend\src\api\smmsApi.ts:15

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"app" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\App.tsx:124
- [Frontend Worker] C:\Dev\SMMS\frontend\src\App.tsx:124
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\App.tsx:124
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\App.tsx:124
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\App.tsx:124
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\App.tsx:124

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"sw" has complexity issues across 2 layers (Security & Compliance Agent, Performance & Resource Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\public\sw.js:67
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\public\sw.js:141
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\public\sw.js:67
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\public\sw.js:141
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\dist\sw.js:67
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\dist\sw.js:141

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"loginpage" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Admin Dashboard Worker, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\admin\src\LoginPage.tsx:9
- [Performance & Resource Agent] C:\Dev\SMMS\admin\src\LoginPage.tsx:9
- [Admin Dashboard Worker] C:\Dev\SMMS\admin\src\LoginPage.tsx:9
- [Dependency & Coupling Agent] C:\Dev\SMMS\admin\src\LoginPage.tsx:9
- [Test Quality Agent] C:\Dev\SMMS\admin\src\LoginPage.tsx:9
- [Documentation & Knowledge Agent] C:\Dev\SMMS\admin\src\LoginPage.tsx:9

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"dashboard" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Admin Dashboard Worker, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Security & Compliance Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Performance & Resource Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Performance & Resource Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Admin Dashboard Worker] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Admin Dashboard Worker] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Dependency & Coupling Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Dependency & Coupling Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Test Quality Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Test Quality Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Documentation & Knowledge Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Documentation & Knowledge Agent] C:\Dev\SMMS\admin\src\Dashboard.tsx:93
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\pages\Dashboard.tsx:39

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"init_ai_memory" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Security & Compliance Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Performance & Resource Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Performance & Resource Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Test Quality Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Test Quality Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Architecture Worker] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48
- [Architecture Worker] C:\Dev\SMMS\backend\scripts\init_ai_memory.py:48

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"cleanup_duplicate_roles" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Security & Compliance Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Performance & Resource Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Performance & Resource Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Test Quality Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Test Quality Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Architecture Worker] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32
- [Architecture Worker] C:\Dev\SMMS\backend\scripts\cleanup_duplicate_roles.py:32

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"backfill_wo_sla_dates" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\scripts\backfill_wo_sla_dates.py:59
- [Performance & Resource Agent] C:\Dev\SMMS\backend\scripts\backfill_wo_sla_dates.py:59
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\scripts\backfill_wo_sla_dates.py:59
- [Test Quality Agent] C:\Dev\SMMS\backend\scripts\backfill_wo_sla_dates.py:59
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\scripts\backfill_wo_sla_dates.py:59
- [Architecture Worker] C:\Dev\SMMS\backend\scripts\backfill_wo_sla_dates.py:59

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"backfill_spare_part_qr_codes" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\scripts\backfill_spare_part_qr_codes.py:30
- [Performance & Resource Agent] C:\Dev\SMMS\backend\scripts\backfill_spare_part_qr_codes.py:30
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\scripts\backfill_spare_part_qr_codes.py:30
- [Test Quality Agent] C:\Dev\SMMS\backend\scripts\backfill_spare_part_qr_codes.py:30
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\scripts\backfill_spare_part_qr_codes.py:30
- [Architecture Worker] C:\Dev\SMMS\backend\scripts\backfill_spare_part_qr_codes.py:30

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"backfill_asset_qr_codes" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\scripts\backfill_asset_qr_codes.py:29
- [Performance & Resource Agent] C:\Dev\SMMS\backend\scripts\backfill_asset_qr_codes.py:29
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\scripts\backfill_asset_qr_codes.py:29
- [Test Quality Agent] C:\Dev\SMMS\backend\scripts\backfill_asset_qr_codes.py:29
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\scripts\backfill_asset_qr_codes.py:29
- [Architecture Worker] C:\Dev\SMMS\backend\scripts\backfill_asset_qr_codes.py:29

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"main" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\main.py:1002
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\main.py:1189
- [Backend Worker] C:\Dev\SMMS\backend\app\main.py:1002
- [Backend Worker] C:\Dev\SMMS\backend\app\main.py:1189
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\main.py:1002
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\main.py:1189
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\main.py:1002
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\main.py:1189
- [Test Quality Agent] C:\Dev\SMMS\backend\app\main.py:1002
- [Test Quality Agent] C:\Dev\SMMS\backend\app\main.py:1189
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\main.py:1002
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\main.py:1189
- [Architecture Worker] C:\Dev\SMMS\backend\app\main.py:1002
- [Architecture Worker] C:\Dev\SMMS\backend\app\main.py:1189

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"auth_utils" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\auth_utils.py:92
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\auth_utils.py:178
- [Backend Worker] C:\Dev\SMMS\backend\app\auth_utils.py:92
- [Backend Worker] C:\Dev\SMMS\backend\app\auth_utils.py:178
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\auth_utils.py:92
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\auth_utils.py:178
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\auth_utils.py:92
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\auth_utils.py:178
- [Test Quality Agent] C:\Dev\SMMS\backend\app\auth_utils.py:92
- [Test Quality Agent] C:\Dev\SMMS\backend\app\auth_utils.py:178
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\auth_utils.py:92
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\auth_utils.py:178
- [Architecture Worker] C:\Dev\SMMS\backend\app\auth_utils.py:92
- [Architecture Worker] C:\Dev\SMMS\backend\app\auth_utils.py:178

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"coverage_html_cb_513c77fd" has complexity issues across 2 layers (Security & Compliance Agent, Performance & Resource Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:59
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:147
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:147
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:162
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:59
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:147
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:147
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_513c77fd.js:162

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"coverage_html_cb_497bf287" has complexity issues across 2 layers (Security & Compliance Agent, Performance & Resource Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:59
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:144
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:144
- [Security & Compliance Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:159
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:59
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:144
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:144
- [Performance & Resource Agent] C:\Dev\SMMS\backend\htmlcov\coverage_html_cb_497bf287.js:159

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"useofflinesync" has complexity issues across 7 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\hooks\useOfflineSync.ts:47
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\hooks\useOfflineSync.ts:47
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\hooks\useOfflineSync.ts:47
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\hooks\useOfflineSync.ts:47
- [Mobile Worker] C:\Dev\SMMS\mobile\src\hooks\useOfflineSync.ts:47
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\hooks\useOfflineSync.ts:47
- [Architecture Worker] C:\Dev\SMMS\mobile\src\hooks\useOfflineSync.ts:47

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usehealthdata" has complexity issues across 7 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:177
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:279
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:177
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:279
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:177
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:279
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:177
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:279
- [Mobile Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Mobile Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Mobile Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:177
- [Mobile Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:279
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:177
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:279
- [Architecture Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Architecture Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:61
- [Architecture Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:177
- [Architecture Worker] C:\Dev\SMMS\mobile\src\hooks\useHealthData.ts:279

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"syncstatusindicator" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:57
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:57
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:57
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:57
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:57
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:22
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\SyncStatusIndicator.tsx:57

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"splashscreen" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\SplashScreen.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\SplashScreen.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\SplashScreen.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\SplashScreen.tsx:38
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\SplashScreen.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\SplashScreen.tsx:38

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"authstore" has complexity issues across 7 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:56
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:78
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:56
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:78
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:78
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:56
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:78
- [Mobile Worker] C:\Dev\SMMS\mobile\src\store\authStore.ts:56
- [Mobile Worker] C:\Dev\SMMS\mobile\src\store\authStore.ts:78
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\store\authStore.ts:78
- [Architecture Worker] C:\Dev\SMMS\mobile\src\store\authStore.ts:56
- [Architecture Worker] C:\Dev\SMMS\mobile\src\store\authStore.ts:78

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"[id]" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:163
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:166
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:163
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:163
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:163
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:166
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:166
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:163
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:163
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:163
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:166
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:163
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:144
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:166
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:607
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:752
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id].tsx:993
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\spare-part\[id].tsx:163
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\downtime\[id].tsx:102
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:149
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\asset\[id].tsx:163

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"work-orders" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\work-orders.tsx:165

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"technicians" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\technicians.tsx:48
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\technicians.py:220
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\technicians.py:220
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\technicians.tsx:48
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\technicians.py:220
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\technicians.tsx:48
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\technicians.py:220
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\technicians.tsx:48
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\technicians.py:220
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\technicians.tsx:48
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\technicians.py:220
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\technicians.py:220

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"spare-parts" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:18
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:51
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:18
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:18
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:51
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:18
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:18
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\spare-parts.tsx:51

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"settings" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\settings.tsx:43

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"home" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\(tabs)\home.tsx:21

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usewebsocket" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:103
- [Frontend Worker] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Frontend Worker] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Frontend Worker] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:103
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:103
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:103
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:103
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:103
- [Architecture Worker] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Architecture Worker] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:62
- [Architecture Worker] C:\Dev\SMMS\frontend\src\hooks\useWebSocket.ts:103

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usetenantfeatures" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:121
- [Frontend Worker] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Frontend Worker] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Frontend Worker] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:121
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:121
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:121
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:121
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:111
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\hooks\useTenantFeatures.tsx:121

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"trialbanner" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:187
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:187
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:187
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:187
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:187
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:36
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\TrialBanner.tsx:187

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"navigation" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\Navigation.tsx:8

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"navigation.backup" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\Navigation.backup.tsx:8

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"featureguard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\FeatureGuard.tsx:86
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\FeatureGuard.tsx:86
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\FeatureGuard.tsx:86
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\FeatureGuard.tsx:86
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\FeatureGuard.tsx:86
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\FeatureGuard.tsx:86

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"enterprisefeaturegate" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\EnterpriseFeatureGate.tsx:13
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\EnterpriseFeatureGate.tsx:13
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\EnterpriseFeatureGate.tsx:13
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\EnterpriseFeatureGate.tsx:13
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\EnterpriseFeatureGate.tsx:13
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\EnterpriseFeatureGate.tsx:13

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"enhancedapi" has complexity issues across 8 layers (Security & Compliance Agent, Schema Standardization Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213
- [Schema Standardization Agent] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213
- [Frontend Worker] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213
- [Architecture Worker] C:\Dev\SMMS\frontend\src\api\enhancedApi.ts:213

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"iso14224_step5_views" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step5_views.py:16
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step5_views.py:16
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step5_views.py:16
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step5_views.py:16
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step5_views.py:16
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\iso14224_step5_views.py:16

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"iso14224_step4_components" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step4_components.py:17
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step4_components.py:17
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step4_components.py:17
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step4_components.py:17
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step4_components.py:17
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\iso14224_step4_components.py:17

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"iso14224_step3_hierarchy" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step3_hierarchy.py:17
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step3_hierarchy.py:17
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step3_hierarchy.py:17
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step3_hierarchy.py:17
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step3_hierarchy.py:17
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\iso14224_step3_hierarchy.py:17

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"iso14224_step2_extend_assets" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step2_extend_assets.py:18
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step2_extend_assets.py:18
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step2_extend_assets.py:18
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step2_extend_assets.py:18
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step2_extend_assets.py:18
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\iso14224_step2_extend_assets.py:18

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"iso14224_step1_reference" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step1_reference.py:18
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step1_reference.py:18
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step1_reference.py:18
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step1_reference.py:18
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\iso14224_step1_reference.py:18
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\iso14224_step1_reference.py:18

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"fc5c930c2125_fix_iso14224_views_tenant_isolation" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\fc5c930c2125_fix_iso14224_views_tenant_isolation.py:33
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\fc5c930c2125_fix_iso14224_views_tenant_isolation.py:33
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\fc5c930c2125_fix_iso14224_views_tenant_isolation.py:33
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\fc5c930c2125_fix_iso14224_views_tenant_isolation.py:33
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\fc5c930c2125_fix_iso14224_views_tenant_isolation.py:33
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\fc5c930c2125_fix_iso14224_views_tenant_isolation.py:33

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"f37fc99ebf60_add_subscription_tiers_v2" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\f37fc99ebf60_add_subscription_tiers_v2.py:32
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\f37fc99ebf60_add_subscription_tiers_v2.py:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\f37fc99ebf60_add_subscription_tiers_v2.py:32
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\f37fc99ebf60_add_subscription_tiers_v2.py:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\f37fc99ebf60_add_subscription_tiers_v2.py:32
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\f37fc99ebf60_add_subscription_tiers_v2.py:32

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"de69581aee41_add_purchase_orders_and_requisition_fk" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\de69581aee41_add_purchase_orders_and_requisition_fk.py:24
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\de69581aee41_add_purchase_orders_and_requisition_fk.py:24
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\de69581aee41_add_purchase_orders_and_requisition_fk.py:24
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\de69581aee41_add_purchase_orders_and_requisition_fk.py:24
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\de69581aee41_add_purchase_orders_and_requisition_fk.py:24
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\de69581aee41_add_purchase_orders_and_requisition_fk.py:24

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"d7cd6543a391_add_maintenance_automation_tables" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\d7cd6543a391_add_maintenance_automation_tables.py:21
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\d7cd6543a391_add_maintenance_automation_tables.py:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\d7cd6543a391_add_maintenance_automation_tables.py:21
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\d7cd6543a391_add_maintenance_automation_tables.py:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\d7cd6543a391_add_maintenance_automation_tables.py:21
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\d7cd6543a391_add_maintenance_automation_tables.py:21

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"a1b2c3d4e5f6_add_subscription_tiers" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\a1b2c3d4e5f6_add_subscription_tiers.py:21
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\a1b2c3d4e5f6_add_subscription_tiers.py:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\a1b2c3d4e5f6_add_subscription_tiers.py:21
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\a1b2c3d4e5f6_add_subscription_tiers.py:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\a1b2c3d4e5f6_add_subscription_tiers.py:21
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\a1b2c3d4e5f6_add_subscription_tiers.py:21

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"802dc5cf918c_add_oem_and_oemmanual_tables" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\802dc5cf918c_add_oem_and_oemmanual_tables.py:75
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\802dc5cf918c_add_oem_and_oemmanual_tables.py:75
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\802dc5cf918c_add_oem_and_oemmanual_tables.py:75
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\802dc5cf918c_add_oem_and_oemmanual_tables.py:75
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\802dc5cf918c_add_oem_and_oemmanual_tables.py:75
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\802dc5cf918c_add_oem_and_oemmanual_tables.py:75

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"48df42341f06_iso_compliant_work_order_refactor" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\48df42341f06_iso_compliant_work_order_refactor.py:25
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\48df42341f06_iso_compliant_work_order_refactor.py:25
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\48df42341f06_iso_compliant_work_order_refactor.py:25
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\48df42341f06_iso_compliant_work_order_refactor.py:25
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\48df42341f06_iso_compliant_work_order_refactor.py:25
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\48df42341f06_iso_compliant_work_order_refactor.py:25

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251223_rfq_gap_fill" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_rfq_gap_fill.py:26
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_rfq_gap_fill.py:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_rfq_gap_fill.py:26
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_rfq_gap_fill.py:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_rfq_gap_fill.py:26
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251223_rfq_gap_fill.py:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251223_meter_and_scheduled_reports" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_meter_and_scheduled_reports.py:28
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_meter_and_scheduled_reports.py:28
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_meter_and_scheduled_reports.py:28
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_meter_and_scheduled_reports.py:28
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_meter_and_scheduled_reports.py:28
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251223_meter_and_scheduled_reports.py:28

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251223_add_missing_scheduled_columns" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_add_missing_scheduled_columns.py:21
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_add_missing_scheduled_columns.py:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_add_missing_scheduled_columns.py:21
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_add_missing_scheduled_columns.py:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251223_add_missing_scheduled_columns.py:21
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251223_add_missing_scheduled_columns.py:21

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251214_downtime_intelligence_engine" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251214_downtime_intelligence_engine.py:24
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251214_downtime_intelligence_engine.py:24
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251214_downtime_intelligence_engine.py:24
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251214_downtime_intelligence_engine.py:24
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251214_downtime_intelligence_engine.py:24
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251214_downtime_intelligence_engine.py:24

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251212_fmea_module" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251212_fmea_module.py:20
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251212_fmea_module.py:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251212_fmea_module.py:20
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251212_fmea_module.py:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251212_fmea_module.py:20
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251212_fmea_module.py:20

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251125_enhance_users_and_work_assignments" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251125_enhance_users_and_work_assignments.py:29
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251125_enhance_users_and_work_assignments.py:29
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251125_enhance_users_and_work_assignments.py:29
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251125_enhance_users_and_work_assignments.py:29
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251125_enhance_users_and_work_assignments.py:29
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251125_enhance_users_and_work_assignments.py:29

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251117_hierarchy" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251117_hierarchy.py:18
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251117_hierarchy.py:18
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251117_hierarchy.py:18
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251117_hierarchy.py:18
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251117_hierarchy.py:18
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251117_hierarchy.py:18

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20251105_standardize_tenant_columns" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20251105_standardize_tenant_columns.py:26
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20251105_standardize_tenant_columns.py:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20251105_standardize_tenant_columns.py:26
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20251105_standardize_tenant_columns.py:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20251105_standardize_tenant_columns.py:26
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20251105_standardize_tenant_columns.py:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"20241213_fmea_enterprise_enhancements" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\20241213_fmea_enterprise_enhancements.py:28
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\20241213_fmea_enterprise_enhancements.py:28
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\20241213_fmea_enterprise_enhancements.py:28
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\20241213_fmea_enterprise_enhancements.py:28
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\20241213_fmea_enterprise_enhancements.py:28
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\20241213_fmea_enterprise_enhancements.py:28

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"0dea4205b541_add_pm_system_tables" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\alembic\versions\0dea4205b541_add_pm_system_tables.py:21
- [Performance & Resource Agent] C:\Dev\SMMS\backend\alembic\versions\0dea4205b541_add_pm_system_tables.py:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\alembic\versions\0dea4205b541_add_pm_system_tables.py:21
- [Test Quality Agent] C:\Dev\SMMS\backend\alembic\versions\0dea4205b541_add_pm_system_tables.py:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\alembic\versions\0dea4205b541_add_pm_system_tables.py:21
- [Architecture Worker] C:\Dev\SMMS\backend\alembic\versions\0dea4205b541_add_pm_system_tables.py:21

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"audit_hash" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\utils\audit_hash.py:119
- [Backend Worker] C:\Dev\SMMS\backend\app\utils\audit_hash.py:119
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\utils\audit_hash.py:119
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\utils\audit_hash.py:119
- [Test Quality Agent] C:\Dev\SMMS\backend\app\utils\audit_hash.py:119
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\utils\audit_hash.py:119
- [Architecture Worker] C:\Dev\SMMS\backend\app\utils\audit_hash.py:119

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"work_orders" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:284
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:988
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:1086
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:284
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:988
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:1086
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:284
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:988
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:1086
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:284
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:988
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:1086
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:284
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:988
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:1086
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:284
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:988
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\work_orders.py:1086
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:89
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:284
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:362
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:988
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\work_orders.py:1086

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"webhooks" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\webhooks.py:56
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\webhooks.py:56

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"user_import" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\user_import.py:349
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\user_import.py:349

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"template_generator" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:40
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:249
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:615
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:825
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:40
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:249
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:615
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:825
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:40
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:249
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:615
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:825
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:40
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:249
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:615
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:825
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:40
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:249
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:615
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:825
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:40
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:249
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:615
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\template_generator.py:825
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:40
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:249
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:370
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:615
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\template_generator.py:825

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"signup" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\signup.py:182
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\signup.py:606
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\signup.py:606

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"session" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\session.py:47
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\session.py:47

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"scheduled_reports" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\scheduled_reports.py:525

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"roles" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:167
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:323
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:475
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\roles.py:962
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:167
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:323
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:475
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\roles.py:962
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:167
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:323
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:475
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\roles.py:962
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:167
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:323
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:475
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\roles.py:962
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:167
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:323
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:475
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\roles.py:962
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:167
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:323
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:475
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\roles.py:962
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:167
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:323
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:475
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:602
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:723
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\roles.py:962

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"requisitions" has complexity issues across 8 layers (Security & Compliance Agent, Backend Worker, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:402
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:310
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:360
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:413
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:700
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:709
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\requisitions.py:402
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:310
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:360
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:413
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:700
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:709
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:402
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:310
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:360
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:413
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:700
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:709
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:402
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:310
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:360
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:413
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:700
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:709
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:402
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:310
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:360
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:413
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:700
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:709
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:402
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:63
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:310
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:360
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:413
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:700
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\Requisitions.tsx:709
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\requisitions.py:402
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\requisitions.py:679
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\requisitions.py:679

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pm_templates" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:189
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:670
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Backend Worker] C:\Dev\SMMS\backend\app\crud\pm_templates.py:189
- [Backend Worker] C:\Dev\SMMS\backend\app\crud\pm_templates.py:670
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:189
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:670
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:189
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:670
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Test Quality Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:189
- [Test Quality Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:670
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:189
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\crud\pm_templates.py:670
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\pm_templates.py:302
- [Architecture Worker] C:\Dev\SMMS\backend\app\crud\pm_templates.py:189
- [Architecture Worker] C:\Dev\SMMS\backend\app\crud\pm_templates.py:670

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pm_schedules" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\pm_schedules.py:376
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\pm_schedules.py:376
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\pm_schedules.py:376
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\pm_schedules.py:376
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\pm_schedules.py:376
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\pm_schedules.py:376
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\pm_schedules.py:376

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"oem_import" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem_import.py:201
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem_import.py:201
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem_import.py:201
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem_import.py:201
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem_import.py:201
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem_import.py:201
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem_import.py:201

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"oem" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:62
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:655
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:770
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\oem.py:1080
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:62
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:655
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:770
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\oem.py:1080
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:62
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:655
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:770
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\oem.py:1080
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:62
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:655
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:770
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\oem.py:1080
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:62
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:655
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:770
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\oem.py:1080
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:62
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:655
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:770
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\oem.py:1080
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:62
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:118
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:396
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:655
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:770
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\oem.py:1080

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"mfa" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\mfa.py:287
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\mfa.py:287
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\mfa.py:287
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\mfa.py:287
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\mfa.py:287
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\mfa.py:287
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\mfa.py:287

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"meter_tracking" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:759
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:759
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:759
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:759
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:759
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:759
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:590
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\meter_tracking.py:759

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"material_import" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:56
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:312
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:423
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\material_import.py:423

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"iot_integration" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\iot_integration.py:600
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\iot_integration.py:600
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\iot_integration.py:600
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\iot_integration.py:600
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\iot_integration.py:600
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\iot_integration.py:600
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\iot_integration.py:600

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"import_data" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\import_data.py:164
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\import_data.py:164
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\import_data.py:164
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\import_data.py:164
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\import_data.py:164
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\import_data.py:164
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\import_data.py:164

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"fmea" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\fmea.py:707
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\fmea.py:707

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"downtime" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:320
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:345
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:320
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:345
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:320
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:345
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:320
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:345
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:320
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:345
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:320
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:345
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:320
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:345
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:557
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\downtime.py:557

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"cycle_counting" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\cycle_counting.py:473

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"crews" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\crews.py:522
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\crews.py:522
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\crews.py:522
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\crews.py:522
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\crews.py:522
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\crews.py:522
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\crews.py:522

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"audit" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\audit.py:94
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\audit.py:94
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\audit.py:94
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\audit.py:94
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\audit.py:94
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\audit.py:94
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\audit.py:94

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"asset_import" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:53
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:53
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:53
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:53
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:53
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:431
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:557
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:760
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:915
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_import.py:915

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"asset_hierarchy" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:85
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:279
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:85
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:279
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:85
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:279
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:85
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:279
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:85
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:279
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:85
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:279
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:85
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\asset_hierarchy.py:279

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"analytics" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\analytics.py:242
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\analytics.py:242

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ai_routes" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:298
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\ai_routes.py:298
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:298
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:298
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:298
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:298
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\ai_routes.py:298
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\ai_routes.py:469

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ai_features" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:160
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:284
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:453
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\ai_features.py:160
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\ai_features.py:284
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\ai_features.py:453
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:160
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:284
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:453
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:160
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:284
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:453
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:160
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:284
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:453
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:160
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:284
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\ai_features.py:453
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\ai_features.py:160
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\ai_features.py:284
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\ai_features.py:453

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"admin" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\admin.py:811
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\admin.py:850
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\admin.py:811
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\admin.py:850
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Backend Worker] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\admin.py:811
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\admin.py:850
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\admin.py:811
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\admin.py:850
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\admin.py:811
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\admin.py:850
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Test Quality Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\admin.py:811
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\admin.py:850
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\admin.py:519
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\admin.py:811
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\admin.py:850
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\admin.py:952
- [Architecture Worker] C:\Dev\SMMS\backend\app\routes\admin.py:952

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"webhook_delivery" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\webhook_delivery.py:295
- [Backend Worker] C:\Dev\SMMS\backend\app\services\webhook_delivery.py:295
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\webhook_delivery.py:295
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\webhook_delivery.py:295
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\webhook_delivery.py:295
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\webhook_delivery.py:295
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\webhook_delivery.py:295

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"user_sync" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:86
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Backend Worker] C:\Dev\SMMS\backend\app\services\user_sync.py:86
- [Backend Worker] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Backend Worker] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:86
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:86
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:86
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:86
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\user_sync.py:86
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\user_sync.py:227
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\user_sync.py:227

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"role_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\role_service.py:66
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\role_service.py:128
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\role_service.py:192
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Backend Worker] C:\Dev\SMMS\backend\app\services\role_service.py:66
- [Backend Worker] C:\Dev\SMMS\backend\app\services\role_service.py:128
- [Backend Worker] C:\Dev\SMMS\backend\app\services\role_service.py:192
- [Backend Worker] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Backend Worker] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\role_service.py:66
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\role_service.py:128
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\role_service.py:192
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\role_service.py:66
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\role_service.py:128
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\role_service.py:192
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\role_service.py:66
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\role_service.py:128
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\role_service.py:192
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\role_service.py:66
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\role_service.py:128
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\role_service.py:192
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\role_service.py:66
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\role_service.py:128
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\role_service.py:192
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\role_service.py:267
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\role_service.py:267

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"reports_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:774
- [Backend Worker] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Backend Worker] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Backend Worker] C:\Dev\SMMS\backend\app\services\reports_service.py:774
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:774
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:774
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:774
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\reports_service.py:774
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\reports_service.py:622
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\reports_service.py:774

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pm_scheduler" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\pm_scheduler.py:70
- [Backend Worker] C:\Dev\SMMS\backend\app\services\pm_scheduler.py:70
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\pm_scheduler.py:70
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\pm_scheduler.py:70
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\pm_scheduler.py:70
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\pm_scheduler.py:70
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\pm_scheduler.py:70

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pm_auto_wo_generator" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:347
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:481
- [Backend Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Backend Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Backend Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:347
- [Backend Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:481
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:347
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:481
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:347
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:481
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:347
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:481
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:347
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:481
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:160
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:347
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\pm_auto_wo_generator.py:481

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pii_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\pii_service.py:422
- [Backend Worker] C:\Dev\SMMS\backend\app\services\pii_service.py:422
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\pii_service.py:422
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\pii_service.py:422
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\pii_service.py:422
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\pii_service.py:422
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\pii_service.py:422

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"mfa_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Backend Worker] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Backend Worker] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\mfa_service.py:210
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\mfa_service.py:210

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"import_validator_adapter" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\import_validator_adapter.py:34
- [Backend Worker] C:\Dev\SMMS\backend\app\services\import_validator_adapter.py:34
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\import_validator_adapter.py:34
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\import_validator_adapter.py:34
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\import_validator_adapter.py:34
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\import_validator_adapter.py:34
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\import_validator_adapter.py:34

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"fmea_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\fmea_service.py:768
- [Backend Worker] C:\Dev\SMMS\backend\app\services\fmea_service.py:768
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\fmea_service.py:768
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\fmea_service.py:768
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\fmea_service.py:768
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\fmea_service.py:768
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\fmea_service.py:768

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"downtime_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:407
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1585
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Backend Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:407
- [Backend Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:1585
- [Backend Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Backend Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:407
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1585
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:407
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1585
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:407
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1585
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:407
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1585
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:407
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:1585
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\downtime_service.py:1714

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"depreciation_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:293
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:402
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:604
- [Backend Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:293
- [Backend Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:402
- [Backend Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Backend Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Backend Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:604
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:293
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:402
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:604
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:293
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:402
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:604
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:293
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:402
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:604
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:293
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:402
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\depreciation_service.py:604
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:293
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:402
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:496
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\depreciation_service.py:604

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"coupa_integration_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Backend Worker] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Backend Worker] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\coupa_integration_service.py:132

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"comprehensive_kpi_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\comprehensive_kpi_service.py:667
- [Backend Worker] C:\Dev\SMMS\backend\app\services\comprehensive_kpi_service.py:667
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\comprehensive_kpi_service.py:667
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\comprehensive_kpi_service.py:667
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\comprehensive_kpi_service.py:667
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\comprehensive_kpi_service.py:667
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\comprehensive_kpi_service.py:667

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"aws_ses_service_backup" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service_backup.py:107
- [Backend Worker] C:\Dev\SMMS\backend\app\services\aws_ses_service_backup.py:107
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service_backup.py:107
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service_backup.py:107
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service_backup.py:107
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service_backup.py:107
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\aws_ses_service_backup.py:107

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"aws_ses_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service.py:107
- [Backend Worker] C:\Dev\SMMS\backend\app\services\aws_ses_service.py:107
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service.py:107
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service.py:107
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service.py:107
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\aws_ses_service.py:107
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\aws_ses_service.py:107

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ariba_integration_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:74
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:74
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:74
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:74
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:74
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:74
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:74
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ariba_integration_service.py:176

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ai_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:190
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:342
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_service.py:190
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_service.py:342
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:190
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:342
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:190
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:342
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:190
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:342
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:190
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_service.py:342
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_service.py:190
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_service.py:342

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ai_manual_extractor" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:228
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:285
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:228
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:285
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:228
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:285
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:228
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:285
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:228
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:285
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:228
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:285
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:228
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:285
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_manual_extractor.py:406

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ai_chat_service_optimized" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:53
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:53
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:53
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:53
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:53
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service_optimized.py:259

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"ai_chat_service" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:113
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:525
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:621
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:720
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1150
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1299
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1463
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:113
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:525
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:621
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:720
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1150
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1299
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1463
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Backend Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:113
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:525
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:621
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:720
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1150
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1299
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1463
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:113
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:525
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:621
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:720
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1150
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1299
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1463
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:113
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:525
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:621
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:720
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1150
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1299
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1463
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Test Quality Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:113
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:525
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:621
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:720
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1150
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1299
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1463
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:113
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:210
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:317
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:422
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:525
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:621
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:720
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:786
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1150
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1299
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1463
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643
- [Architecture Worker] C:\Dev\SMMS\backend\app\services\ai_chat_service.py:1643

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"validation" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\validation.py:43
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\validation.py:43
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\validation.py:43
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\validation.py:43
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\validation.py:43
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\validation.py:43
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\validation.py:43

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"token_refresh" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\token_refresh.py:165

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"tenant_security" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\tenant_security.py:76

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"tenant_context" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\tenant_context.py:56

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"rls_context" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\middleware\rls_context.py:31
- [Backend Worker] C:\Dev\SMMS\backend\app\middleware\rls_context.py:31
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\middleware\rls_context.py:31
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\middleware\rls_context.py:31
- [Test Quality Agent] C:\Dev\SMMS\backend\app\middleware\rls_context.py:31
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\middleware\rls_context.py:31
- [Architecture Worker] C:\Dev\SMMS\backend\app\middleware\rls_context.py:31

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"jwt_verify" has complexity issues across 7 layers (Security & Compliance Agent, Backend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\backend\app\auth\jwt_verify.py:19
- [Backend Worker] C:\Dev\SMMS\backend\app\auth\jwt_verify.py:19
- [Performance & Resource Agent] C:\Dev\SMMS\backend\app\auth\jwt_verify.py:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\backend\app\auth\jwt_verify.py:19
- [Test Quality Agent] C:\Dev\SMMS\backend\app\auth\jwt_verify.py:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\backend\app\auth\jwt_verify.py:19
- [Architecture Worker] C:\Dev\SMMS\backend\app\auth\jwt_verify.py:19

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"slideaction" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\ui\SlideAction.tsx:35

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"tasklist" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:185
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:185
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:185
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:185
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:185
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:96
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:185
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\work-orders\TaskList.tsx:362

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"signaturecanvas" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\work-orders\SignatureCanvas.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\work-orders\SignatureCanvas.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\work-orders\SignatureCanvas.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\work-orders\SignatureCanvas.tsx:27
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\work-orders\SignatureCanvas.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\work-orders\SignatureCanvas.tsx:27

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"smsssearchbar" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\smms\SMSSSearchBar.tsx:24
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\smms\SMSSSearchBar.tsx:24
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\smms\SMSSSearchBar.tsx:24
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\smms\SMSSSearchBar.tsx:24
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\smms\SMSSSearchBar.tsx:24
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\smms\SMSSSearchBar.tsx:24

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"moduletile" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\smms\ModuleTile.tsx:28
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\smms\ModuleTile.tsx:28
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\smms\ModuleTile.tsx:28
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\smms\ModuleTile.tsx:28
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\smms\ModuleTile.tsx:28
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\smms\ModuleTile.tsx:28

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"gradientcard" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\smms\GradientCard.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\smms\GradientCard.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\smms\GradientCard.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\smms\GradientCard.tsx:27
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\smms\GradientCard.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\smms\GradientCard.tsx:27

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"floatingtabbar" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\smms\FloatingTabBar.tsx:13
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\smms\FloatingTabBar.tsx:13
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\smms\FloatingTabBar.tsx:13
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\smms\FloatingTabBar.tsx:13
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\smms\FloatingTabBar.tsx:13
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\smms\FloatingTabBar.tsx:13

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"stepleaderboard" has complexity issues across 6 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Mobile Worker, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Test Quality Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Mobile Worker] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\src\components\settings\StepLeaderboard.tsx:87

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"execute" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Security & Compliance Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:364
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Performance & Resource Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:364
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Dependency & Coupling Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:364
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Test Quality Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:364
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:157
- [Documentation & Knowledge Agent] C:\Dev\SMMS\mobile\app\work-order\[id]\execute.tsx:364

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"authcontext" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:46
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:50
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:138
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:147
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:205
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:245
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:46
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:50
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:138
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:147
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:205
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:245
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:46
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:50
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:138
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:147
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:205
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:245
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:46
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:50
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:138
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:147
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:205
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:245
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:46
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:50
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:138
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:147
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:205
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:245
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:31
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:46
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:50
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:138
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:147
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:205
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\AuthContext.tsx:245

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"globalaichat" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\ai-chat\GlobalAIChat.tsx:53

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"searchableselect" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\SearchableSelect.tsx:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"hierarchynavigator" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchyNavigator.tsx:150
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\HierarchyNavigator.tsx:150
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchyNavigator.tsx:150
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchyNavigator.tsx:150
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchyNavigator.tsx:150
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchyNavigator.tsx:150

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"hierarchicallocationpicker" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalLocationPicker.tsx:28

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"hierarchicalassetpicker" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:76
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:76
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:76
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:76
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:76
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:76
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\forms\HierarchicalAssetPicker.tsx:173

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"columnvisibilitycontrol" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\data-display\ColumnVisibilityControl.tsx:23

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"globalauditdrawer" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditDrawer.tsx:95

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"globalauditcontextmenu" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Frontend Worker] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\components\audit\GlobalAuditContextMenu.tsx:35

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderslistpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:291
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:462
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:1048
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:291
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:462
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:1048
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:291
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:462
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:1048
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:291
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:462
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:1048
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:291
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:462
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:1048
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:291
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:462
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:593
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:833
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:835
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrdersListPage.tsx:1048

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderdetailspage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\pages\WorkOrderDetailsPage.tsx:37

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workordertasks" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:89
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:362
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.tsx:556

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workordertasks.table-backup" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:327
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:440
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:327
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:440
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:327
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:440
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:327
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:440
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:327
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:440
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:69
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:327
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderTasks.table-backup.tsx:440

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workordersafety" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderSafety.tsx:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderprintview" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderPrintView.tsx:56

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderparts" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderParts.tsx:20

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderoverview" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderOverview.tsx:38

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderlabor" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderLabor.tsx:32

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderfailuredata" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderFailureData.tsx:21

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workordercloseout" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderCloseout.tsx:38

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderchecklist" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:12
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderChecklist.tsx:132

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderbasicdetails" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderBasicDetails.tsx:35
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderBasicDetails.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderBasicDetails.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderBasicDetails.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderBasicDetails.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\WorkOrderBasicDetails.tsx:35

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"useworkorderedit" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderEdit.ts:15
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderEdit.ts:15
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderEdit.ts:15
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderEdit.ts:15
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderEdit.ts:15
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderEdit.ts:15
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderEdit.ts:15

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"useworkorderdata" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderData.ts:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderData.ts:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderData.ts:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderData.ts:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderData.ts:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderData.ts:53
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrderData.ts:53

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"useworkorder" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\work\hooks\useWorkOrder.ts:41

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"stockalertspage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\StockAlertsPage.tsx:27
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\StockAlertsPage.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\StockAlertsPage.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\StockAlertsPage.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\StockAlertsPage.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\StockAlertsPage.tsx:27

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"sparepartsinventorypage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:572
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:572
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:572
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:572
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:572
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:100
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:229
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:230
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartsInventoryPage.tsx:572

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"sparepartdetailpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartDetailPage.tsx:41
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartDetailPage.tsx:41
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartDetailPage.tsx:41
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartDetailPage.tsx:41
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartDetailPage.tsx:41
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\pages\SparePartDetailPage.tsx:41

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"exportservice" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\reports\utils\exportService.ts:54

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"financialreports" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:369
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:517
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:838
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:969
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:369
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:517
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:838
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:969
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:369
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:517
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:838
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:969
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:369
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:517
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:838
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:969
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:369
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:517
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:838
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:969
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:209
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:369
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:517
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:838
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\FinancialReports.tsx:969

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"executivedashboard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\pages\ExecutiveDashboard.tsx:54

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"interactivekpiconsole" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\InteractiveKPIConsole.tsx:126
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\InteractiveKPIConsole.tsx:126
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\InteractiveKPIConsole.tsx:126
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\InteractiveKPIConsole.tsx:126
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\InteractiveKPIConsole.tsx:126
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\InteractiveKPIConsole.tsx:126

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"flipmetriccard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\FlipMetricCard.tsx:40
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\FlipMetricCard.tsx:40
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\FlipMetricCard.tsx:40
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\FlipMetricCard.tsx:40
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\FlipMetricCard.tsx:40
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\FlipMetricCard.tsx:40

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"enhancedflipmetriccard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\EnhancedFlipMetricCard.tsx:53

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"sparepartqrcodeprintmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:199
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:199
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:199
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:199
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:199
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:132
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartQRCodePrintModal.tsx:199

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"sparepartoverview" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\spare-parts\components\SparePartOverview.tsx:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"purchaseorders" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:162
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:162
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:162
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:162
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:162
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:64
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\purchasing\pages\PurchaseOrders.tsx:162

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"scheduledreportsdashboardpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportsDashboardPage.tsx:305
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportsDashboardPage.tsx:305
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportsDashboardPage.tsx:305
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportsDashboardPage.tsx:305
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportsDashboardPage.tsx:305
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportsDashboardPage.tsx:305

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"scheduledreportformpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\scheduled-reports\pages\ScheduledReportFormPage.tsx:49

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmtemplatebuildertabbed" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:137
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:137
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:137
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:137
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:137
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:45
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilderTabbed.tsx:137

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmtemplatebuilder" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMTemplateBuilder.tsx:23

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmprograms" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMPrograms.tsx:92

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmdashboard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:107
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:121
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:152
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:107
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:121
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:152
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:107
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:121
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:152
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:107
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:121
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:152
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:107
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:121
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:152
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:45
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:107
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:121
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMDashboard.tsx:152

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmcalendarpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:182
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:187
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:182
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:187
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:182
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:187
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:182
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:187
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:182
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:187
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:146
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:182
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMCalendarPage.tsx:187

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmassigntemplate" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:66
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:66
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:66
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:66
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:66
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\PMAssignTemplate.tsx:66

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"capacitypage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:85
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:85
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:85
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:85
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:85
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:36
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityPage.tsx:85

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"capacitylivepage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:242
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:399
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:242
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:399
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:242
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:399
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:242
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:399
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:242
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:399
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:127
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:242
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\CapacityLivePage.tsx:399

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"aichat" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\AIChat.tsx:46

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"technicianswimlanecalendar" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:228
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:228
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:228
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:228
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:228
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:158
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\TechnicianSwimlaneCalendar.tsx:228

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmcalendargrid" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:75
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:78
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:82
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:75
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:78
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:82
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:75
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:78
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:82
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:75
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:78
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:82
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:75
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:78
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:82
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:57
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:75
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:78
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\PMCalendarGrid.tsx:82

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"dynamicactivitybuilder" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\DynamicActivityBuilder.tsx:59

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"capacityoverview" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:121
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:302
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:121
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:302
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:121
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:302
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:121
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:302
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:121
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:302
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:79
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:121
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\CapacityOverview.tsx:302

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"applypmtasksmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\ApplyPMTasksModal.tsx:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usetechnicianmetrics" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useTechnicianMetrics.ts:50

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"useriskanalysis" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:36
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useRiskAnalysis.ts:52

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usecapacitydata" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityData.ts:42
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityData.ts:42
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityData.ts:42
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityData.ts:42
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityData.ts:42
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityData.ts:42
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityData.ts:42

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usecapacitycomputations" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:309
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:369
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:379
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:430
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:309
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:369
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:379
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:430
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:309
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:369
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:379
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:430
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:309
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:369
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:379
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:430
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:309
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:369
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:379
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:430
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:309
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:369
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:379
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:430
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:51
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:309
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:369
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:379
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\hooks\useCapacityComputations.ts:430

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"meterslistpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MetersListPage.tsx:57

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"meterformpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterFormPage.tsx:25

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"meterdashboardpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\meters\pages\MeterDashboardPage.tsx:243

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"sensorspage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorsPage.tsx:68

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"sensorformpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\SensorFormPage.tsx:35

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"iotdashboardpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:160
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:166
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:160
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:166
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:160
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:166
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:160
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:166
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:160
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:166
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:160
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:166
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\IoTDashboardPage.tsx:239

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"gatewayspage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewaysPage.tsx:43

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"gatewayformpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\GatewayFormPage.tsx:18

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"alertspage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\iot\pages\AlertsPage.tsx:53

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"landingpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\pages\LandingPage.tsx:201

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"demologin" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\pages\DemoLogin.tsx:100
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\pages\DemoLogin.tsx:100
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\pages\DemoLogin.tsx:100
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\pages\DemoLogin.tsx:100
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\pages\DemoLogin.tsx:100
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\pages\DemoLogin.tsx:100

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"fmea.enterprise.types" has complexity issues across 8 layers (Security & Compliance Agent, Schema Standardization Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477
- [Schema Standardization Agent] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\fmea\types\fmea.enterprise.types.ts:477

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"worksheetdetailpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:93
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:223
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:262
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:351
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:1027
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:93
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:223
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:262
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:351
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:1027
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:93
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:223
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:262
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:351
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:1027
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:93
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:223
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:262
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:351
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:1027
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:93
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:223
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:262
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:351
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:1027
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:93
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:133
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:223
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:262
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:351
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:748
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\WorksheetDetailPage.tsx:1027

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"fmeadashboard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:409
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:409
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:409
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:409
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:409
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:389
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\pages\FMEADashboard.tsx:409

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usefmeaqueries" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:224
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:230
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:224
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:230
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:224
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:230
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:224
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:230
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:224
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:230
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:224
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:230
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:224
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\fmea\hooks\useFMEAQueries.ts:230

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"fmeaitemsgrid" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:60
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:184
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:60
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:184
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:60
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:184
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:60
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:184
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:60
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:184
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:60
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:140
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\FMEAItemsGrid.tsx:184

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"enhancedfailuremodeform" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\EnhancedFailureModeForm.tsx:208

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"criticalitymatrix" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CriticalityMatrix.tsx:73

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"createworksheetmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:284
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:284
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:284
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:284
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:284
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:53
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:143
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\fmea\components\CreateWorksheetModal.tsx:284

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"qrscannerpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:42
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:166
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:42
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:166
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:42
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:166
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:42
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:166
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:42
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:166
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:42
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:166
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\QRScannerPage.tsx:355

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"downtimeeventspage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:295
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:406
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:1105
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:295
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:406
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:1105
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:295
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:406
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:1105
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:295
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:406
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:1105
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:295
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:406
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:1105
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:117
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:280
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:295
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:406
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:543
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventsPage.tsx:1105

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"downtimeeventformpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventFormPage.tsx:130

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"downtimeeventdetailpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:136
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:735
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:905
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:136
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:735
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:905
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:136
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:735
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:905
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:136
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:735
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:905
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:136
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:735
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:905
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:136
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:411
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:735
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:905
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1073
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeEventDetailPage.tsx:1388

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"downtimedashboardpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\pages\DowntimeDashboardPage.tsx:305

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usedowntimequeries" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:451
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:453
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:451
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:453
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:451
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:453
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:451
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:453
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:451
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:453
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:451
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:453
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:451
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\downtime\hooks\useDowntimeQueries.ts:453

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"voicecommandoverlay" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:133
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:133
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:133
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:133
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:133
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:104
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\VoiceCommandOverlay.tsx:133

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"telemetryreplay" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\TelemetryReplay.tsx:127

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"spliteventmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\SplitEventModal.tsx:46

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"mergeeventsmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\MergeEventsModal.tsx:40

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"isotaxonomypicker" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:451
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:557
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:451
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:557
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:451
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:557
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:451
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:557
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:451
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:557
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:440
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:451
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\ISOTaxonomyPicker.tsx:557

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"digitaltwinviewer" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:180
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:180
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:180
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:180
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:180
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:152
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\DigitalTwinViewer.tsx:180

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"attachmentuploader" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AttachmentUploader.tsx:25

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"aicopilotanalysis" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\components\AICopilotAnalysis.tsx:170

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"downtimeapi" has complexity issues across 8 layers (Security & Compliance Agent, Schema Standardization Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371
- [Schema Standardization Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Schema Standardization Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:240
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\downtime\api\downtimeApi.ts:371

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"cyclecountdashboardpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:220
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:364
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:633
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:220
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:364
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:633
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:220
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:364
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:633
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:220
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:364
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:633
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:220
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:364
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:633
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:220
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:364
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\cycle-counting\pages\CycleCountDashboardPage.tsx:633

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"authstatusindicator" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:24
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:67
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:24
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:67
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:24
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:67
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:24
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:67
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:24
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:67
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:9
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:24
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\auth\components\AuthStatusIndicator.tsx:67

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"qrscanner" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\QRScanner.tsx:8

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"oemlist" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:122
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:318
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:328
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:122
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:318
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:328
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:122
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:318
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:328
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:122
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:318
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:328
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:122
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:318
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:328
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:34
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:122
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:318
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMList.tsx:328

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"oemdetail" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\OEMDetail.tsx:20

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"isohierarchypage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\ISOHierarchyPage.tsx:51

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"equipmentregistry" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\EquipmentRegistry.tsx:58
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\EquipmentRegistry.tsx:58
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\EquipmentRegistry.tsx:58
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\EquipmentRegistry.tsx:58
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\EquipmentRegistry.tsx:58
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\EquipmentRegistry.tsx:58

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"assetsmanagement" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:160
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:160
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:160
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:160
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:160
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetsManagement.tsx:160

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"assetdetail" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetDetail.tsx:22
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetDetail.tsx:22
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetDetail.tsx:22
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetDetail.tsx:22
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetDetail.tsx:22
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\pages\AssetDetail.tsx:22

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"qrcodeprintmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:206
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:206
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:206
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:206
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:206
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:131
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\QRCodePrintModal.tsx:206

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"floorplandigitaltwin" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:178
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:422
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:427
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:178
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:422
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:427
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:178
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:422
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:427
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:178
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:422
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:427
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:178
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:422
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:427
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:178
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:395
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:422
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\FloorPlanDigitalTwin.tsx:427

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"assetsafetytemplate" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AssetSafetyTemplate.tsx:77

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"aidatasubtabs" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataSubTabs.tsx:101

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"aidatadisplay" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:107
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:121
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:107
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:121
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:107
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:121
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:107
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:121
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:107
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:121
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:99
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:107
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\AIDataDisplay.tsx:121

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"approvaldashboardpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\approvals\pages\ApprovalDashboardPage.tsx:287
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\approvals\pages\ApprovalDashboardPage.tsx:287
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\approvals\pages\ApprovalDashboardPage.tsx:287
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\approvals\pages\ApprovalDashboardPage.tsx:287
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\approvals\pages\ApprovalDashboardPage.tsx:287
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\approvals\pages\ApprovalDashboardPage.tsx:287

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usermanagement" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:241
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:242
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:241
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:242
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:241
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:242
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:241
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:242
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:241
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:242
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:82
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:241
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:242
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserManagement.tsx:313

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"userdetailpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:107
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:107
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:107
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:107
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:107
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:72
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\UserDetailPage.tsx:107

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"superadmindashboard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:137
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:594
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:707
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:717
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:137
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:594
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:707
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:717
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:137
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:594
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:707
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:717
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:137
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:594
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:707
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:717
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:137
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:594
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:707
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:717
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:60
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:137
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:594
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:707
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\SuperAdminDashboard.tsx:717

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"rolesmanagement" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\RolesManagement.tsx:30

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pdfviewer" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\PDFViewer.tsx:13
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\PDFViewer.tsx:13
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\PDFViewer.tsx:13
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\PDFViewer.tsx:13
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\PDFViewer.tsx:13
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\PDFViewer.tsx:13

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"importmanager" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\ImportManager.tsx:17

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"diagnosticpage" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\DiagnosticPage.tsx:19

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"coreenterprise" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:215
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:274
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:360
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:215
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:274
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:360
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:215
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:274
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:360
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:215
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:274
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:360
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:215
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:274
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:360
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:22
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:215
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:274
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\CoreEnterprise.tsx:360

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"billingsettings" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\BillingSettings.tsx:66

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"auditsystem" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\pages\AuditSystem.tsx:15

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"userschedulemodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:52
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:52
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:52
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:52
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:52
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserScheduleModal.tsx:52

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"userdetailsmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\UserDetailsModal.tsx:13

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"tenantmanagementmodals" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:29
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:153
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:29
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:153
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:29
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:153
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:29
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:153
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:29
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:153
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:29
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TenantManagementModals.tsx:153

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"technicianmanagement" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:140
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\TechnicianManagement.tsx:449

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"scheduletimerangepicker" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleTimeRangePicker.tsx:12
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleTimeRangePicker.tsx:12
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleTimeRangePicker.tsx:12
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleTimeRangePicker.tsx:12
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleTimeRangePicker.tsx:12
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleTimeRangePicker.tsx:12

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"scheduledayselector" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ScheduleDaySelector.tsx:19

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"crewmanagement" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:81
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\CrewManagement.tsx:557

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"columnmapper" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\administration\components\ColumnMapper.tsx:39

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workordertimer" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:67
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:67
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:67
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:67
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:67
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:61
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderTimer.tsx:67

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderheader" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\work\components\ui\WorkOrderHeader.tsx:27

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"kpisections" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:32
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:33
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:170
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:171
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:300
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:301
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:434
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:435
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:574
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:575
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:32
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:33
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:170
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:171
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:300
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:301
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:434
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:435
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:574
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:575
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:32
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:33
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:170
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:171
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:300
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:301
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:434
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:435
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:574
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:575
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:33
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:170
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:171
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:300
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:301
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:434
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:435
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:574
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:575
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:32
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:33
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:170
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:171
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:300
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:301
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:434
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:435
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:574
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:575
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:33
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:170
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:171
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:300
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:301
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:434
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:435
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:574
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\KPISections.tsx:575

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"exportdata" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\reports\components\executive\exportData.ts:7

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"capacitypage.test" has complexity issues across 5 layers (Security & Compliance Agent, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:200
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:200
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:200
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:200
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:200
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\pages\__tests__\CapacityPage.test.tsx:438

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"template-builder.utils" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\template-builder.utils.ts:161
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\template-builder.utils.ts:161
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\template-builder.utils.ts:161
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\template-builder.utils.ts:161
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\template-builder.utils.ts:161
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\template-builder.utils.ts:161
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\template-builder.utils.ts:161

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"safetytab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\SafetyTab.tsx:11
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\SafetyTab.tsx:11
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\SafetyTab.tsx:11
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\SafetyTab.tsx:11
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\SafetyTab.tsx:11
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\SafetyTab.tsx:11

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"partstab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\PartsTab.tsx:10
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\PartsTab.tsx:10
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\PartsTab.tsx:10
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\PartsTab.tsx:10
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\PartsTab.tsx:10
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\PartsTab.tsx:10

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"basicinfotab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\BasicInfoTab.tsx:10

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"activitiestab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\template-builder\ActivitiesTab.tsx:19

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"templatestab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\TemplatesTab.tsx:28

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"schedulestab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\SchedulesTab.tsx:25
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\SchedulesTab.tsx:25
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\SchedulesTab.tsx:25
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\SchedulesTab.tsx:25
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\SchedulesTab.tsx:25
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\SchedulesTab.tsx:25

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pm-dashboard.utils" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:68
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:92
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:68
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:92
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:68
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:92
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:68
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:92
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:68
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:92
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:68
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:92
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:68
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\pm-dashboard.utils.ts:92

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"calendartab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\CalendarTab.tsx:21
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\CalendarTab.tsx:21
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\CalendarTab.tsx:21
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\CalendarTab.tsx:21
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\CalendarTab.tsx:21
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\pm-dashboard\CalendarTab.tsx:21

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"workorderassignmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\WorkOrderAssignModal.tsx:33

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"unassignedwopanel" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\UnassignedWOPanel.tsx:30

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"technicianrostertable" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:103
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:103
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:103
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:103
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:103
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:38
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianRosterTable.tsx:103

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"techniciangrid" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:67
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:67
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:67
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:67
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:67
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:33
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianGrid.tsx:67

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"techniciandetailmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianDetailModal.tsx:35

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"techniciancard" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\TechnicianCard.tsx:27

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"simpletechnicianmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleTechnicianModal.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleTechnicianModal.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleTechnicianModal.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleTechnicianModal.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleTechnicianModal.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleTechnicianModal.tsx:19

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"simpleautoassignmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleAutoAssignModal.tsx:24
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleAutoAssignModal.tsx:24
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleAutoAssignModal.tsx:24
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleAutoAssignModal.tsx:24
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleAutoAssignModal.tsx:24
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\SimpleAutoAssignModal.tsx:24

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"schedulelookahead" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ScheduleLookahead.tsx:39

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"quickstatspanel" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\QuickStatsPanel.tsx:41
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\QuickStatsPanel.tsx:41
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\QuickStatsPanel.tsx:41
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\QuickStatsPanel.tsx:41
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\QuickStatsPanel.tsx:41
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\QuickStatsPanel.tsx:41

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"commandcentermetrics" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\CommandCenterMetrics.tsx:36
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\CommandCenterMetrics.tsx:36
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\CommandCenterMetrics.tsx:36
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\CommandCenterMetrics.tsx:36
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\CommandCenterMetrics.tsx:36
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\CommandCenterMetrics.tsx:36

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"actionrequiredtable" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\planning\components\capacity\ActionRequiredTable.tsx:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usesignupform" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\useSignupForm.ts:8
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\components\signup\useSignupForm.ts:8
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\useSignupForm.ts:8
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\useSignupForm.ts:8
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\useSignupForm.ts:8
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\useSignupForm.ts:8
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\home\components\signup\useSignupForm.ts:8

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"signupform" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\SignupForm.tsx:19
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\components\signup\SignupForm.tsx:19
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\SignupForm.tsx:19
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\SignupForm.tsx:19
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\SignupForm.tsx:19
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\components\signup\SignupForm.tsx:19

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"insightsalertssidebar" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\home\components\dashboard\InsightsAlertsSidebar.tsx:14
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\home\components\dashboard\InsightsAlertsSidebar.tsx:14
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\home\components\dashboard\InsightsAlertsSidebar.tsx:14
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\home\components\dashboard\InsightsAlertsSidebar.tsx:14
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\home\components\dashboard\InsightsAlertsSidebar.tsx:14
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\home\components\dashboard\InsightsAlertsSidebar.tsx:14

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"usehierarchydata" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:140
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:176
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:193
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:140
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:176
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:193
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:140
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:176
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:193
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:140
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:176
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:193
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:140
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:176
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:193
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:140
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:176
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:193
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:32
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:140
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:176
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\useHierarchyData.ts:193

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"hierarchytreenode" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyTreeNode.tsx:54
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyTreeNode.tsx:54
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyTreeNode.tsx:54
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyTreeNode.tsx:54
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyTreeNode.tsx:54
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyTreeNode.tsx:54

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"hierarchydetailpanel" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyDetailPanel.tsx:16
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyDetailPanel.tsx:16
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyDetailPanel.tsx:16
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyDetailPanel.tsx:16
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyDetailPanel.tsx:16
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\HierarchyDetailPanel.tsx:16

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"createhierarchyform" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:51
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:51
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:51
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:51
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:51
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:32
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\iso-hierarchy\CreateHierarchyForm.tsx:51

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"createassetmodal" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\CreateAssetModal.tsx:26

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"assetstable" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:31
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:31
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:31
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:31
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:31
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:31
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\AssetsTable.tsx:157

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"assets-management.utils" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:125
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:165
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:253
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:125
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:165
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:253
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:125
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:165
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:253
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:125
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:165
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:253
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:125
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:165
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:253
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:125
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:165
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:253
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:11
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:125
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:165
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:247
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\assets-management\assets-management.utils.ts:253

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"useassetdetail" has complexity issues across 7 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent, Architecture Worker). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\useAssetDetail.ts:94
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\useAssetDetail.ts:94
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\useAssetDetail.ts:94
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\useAssetDetail.ts:94
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\useAssetDetail.ts:94
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\useAssetDetail.ts:94
- [Architecture Worker] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\useAssetDetail.ts:94

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"pmprogramstab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\PMProgramsTab.tsx:30
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\PMProgramsTab.tsx:30
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\PMProgramsTab.tsx:30
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\PMProgramsTab.tsx:30
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\PMProgramsTab.tsx:30
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\PMProgramsTab.tsx:30

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"financialtab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\FinancialTab.tsx:47
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\FinancialTab.tsx:47
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\FinancialTab.tsx:47
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\FinancialTab.tsx:47
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\FinancialTab.tsx:47
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\FinancialTab.tsx:47

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.

### DATA_FLOW (HIGH)
"detailstab" has complexity issues across 6 layers (Security & Compliance Agent, Frontend Worker, Performance & Resource Agent, Dependency & Coupling Agent, Test Quality Agent, Documentation & Knowledge Agent). This domain concept needs unified refactoring.

**Related Issues:**
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Security & Compliance Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Frontend Worker] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Performance & Resource Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Dependency & Coupling Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Test Quality Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11
- [Documentation & Knowledge Agent] C:\Dev\SMMS\frontend\src\features\assets\components\asset-detail\DetailsTab.tsx:11

**Recommendation:** Create a shared domain model or contract. Consider using code generation to keep layers in sync.
