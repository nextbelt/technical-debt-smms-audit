# 🧠 AI-FIRST VS CODE OPTIMIZATION

**Hardware:** 96GB RAM | i9-14900HX | RTX 4090 | Windows 11  
**Workflow:** Prompt-First (GitHub Copilot generates everything)  
**Target:** 90% RAM (~86GB) | Sub-50ms indexing | Zero stale context

---

## 1️⃣ V8 RUNTIME CONFIG (NODE_OPTIONS)

### Environment Variables (User-level)

```powershell
# Run in PowerShell (not elevated)
[Environment]::SetEnvironmentVariable("NODE_OPTIONS", "--max-old-space-size=86016 --max-semi-space-size=1024", "User")
[Environment]::SetEnvironmentVariable("UV_THREADPOOL_SIZE", "24", "User")
```

### argv.json (VS Code V8 Engine)

**Location:** `%APPDATA%\Code\User\argv.json`

```json
{
    "enable-crash-reporter": true,
    "js-flags": "--max-old-space-size=86016 --max-semi-space-size=1024 --optimize-for-size=false --concurrent-marking --parallel-compaction --incremental-marking"
}
```

**Flag Reference:**
| Flag | Value | Purpose |
|------|-------|---------|
| `--max-old-space-size` | 86016 MB | 84GB heap for old generation |
| `--max-semi-space-size` | 1024 MB | 1GB nursery for fast minor GC |
| `--concurrent-marking` | - | Mark objects while JS runs (no pause) |
| `--parallel-compaction` | - | Multi-threaded memory compaction |
| `--incremental-marking` | - | Spread GC work across frames |

---

## 2️⃣ AI-OPTIMIZED settings.json

```json
{
    // ══════════════════════════════════════════════════════════════════
    // 🧠 AI-FIRST CONFIGURATION - COPILOT CONTEXT OPTIMIZATION
    // ══════════════════════════════════════════════════════════════════

    // ─────────────────────────────────────────────────────────────────
    // MEMORY: 90% of 96GB = 86GB
    // ─────────────────────────────────────────────────────────────────
    "files.maxMemoryForLargeFilesMB": 32768,
    "typescript.tsserver.maxTsServerMemory": 86000,

    // ─────────────────────────────────────────────────────────────────
    // COPILOT: Maximum Context Accuracy
    // ─────────────────────────────────────────────────────────────────
    "github.copilot.enable": {
        "*": true,
        "plaintext": true,
        "markdown": true,
        "yaml": true,
        "json": true
    },
    "github.copilot.editor.enableAutoCompletions": true,
    "github.copilot.advanced": {
        "inlineSuggest.count": 3,
        "length": 2000,
        "top_p": 0.95,
        "temperature": 0.1,
        "listCount": 10,
        "debug.overrideEngine": "",
        "debug.testOverrideProxyUrl": "",
        "debug.overrideProxyUrl": ""
    },

    // ─────────────────────────────────────────────────────────────────
    // FILE WATCHER: Exclude Everything the AI Doesn't Need
    // ─────────────────────────────────────────────────────────────────
    "files.watcherExclude": {
        // Package Managers
        "**/node_modules/**": true,
        "**/.pnpm/**": true,
        "**/.yarn/**": true,
        "**/bower_components/**": true,

        // Build Outputs
        "**/dist/**": true,
        "**/build/**": true,
        "**/out/**": true,
        "**/.next/**": true,
        "**/.nuxt/**": true,
        "**/.output/**": true,
        "**/.vercel/**": true,
        "**/.netlify/**": true,
        "**/storybook-static/**": true,

        // Python
        "**/.venv/**": true,
        "**/.venv*/**": true,
        "**/venv/**": true,
        "**/__pycache__/**": true,
        "**/.pytest_cache/**": true,
        "**/*.egg-info/**": true,
        "**/.mypy_cache/**": true,
        "**/.ruff_cache/**": true,

        // Git
        "**/.git/objects/**": true,
        "**/.git/subtree-cache/**": true,
        "**/.git/lfs/**": true,

        // IDE & Editor
        "**/.idea/**": true,
        "**/.vs/**": true,
        "**/.vscode-test/**": true,

        // Testing & Coverage
        "**/coverage/**": true,
        "**/.nyc_output/**": true,
        "**/jest_cache/**": true,
        "**/.jest/**": true,
        "**/playwright-report/**": true,
        "**/test-results/**": true,

        // Logs & Temp
        "**/logs/**": true,
        "**/tmp/**": true,
        "**/temp/**": true,
        "**/.cache/**": true,
        "**/.temp/**": true,
        "**/.tmp/**": true,

        // Lock Files (huge, no AI value)
        "**/package-lock.json": true,
        "**/yarn.lock": true,
        "**/pnpm-lock.yaml": true,
        "**/composer.lock": true,
        "**/Gemfile.lock": true,
        "**/Cargo.lock": true,
        "**/poetry.lock": true,

        // Generated Files
        "**/*.min.js": true,
        "**/*.min.css": true,
        "**/*.map": true,
        "**/*.d.ts": false,
        "**/generated/**": true,
        "**/.generated/**": true,
        "**/auto-generated/**": true,

        // Assets (no code value)
        "**/public/assets/**": true,
        "**/static/assets/**": true,
        "**/*.woff": true,
        "**/*.woff2": true,
        "**/*.ttf": true,
        "**/*.eot": true,
        "**/*.ico": true,
        "**/*.pdf": true,
        "**/*.zip": true,
        "**/*.tar.gz": true
    },

    // ─────────────────────────────────────────────────────────────────
    // SEARCH: Only Index What Copilot Cares About
    // ─────────────────────────────────────────────────────────────────
    "search.exclude": {
        "**/node_modules": true,
        "**/dist": true,
        "**/build": true,
        "**/out": true,
        "**/.next": true,
        "**/coverage": true,
        "**/.venv*": true,
        "**/venv": true,
        "**/__pycache__": true,
        "**/package-lock.json": true,
        "**/yarn.lock": true,
        "**/pnpm-lock.yaml": true,
        "**/*.min.js": true,
        "**/*.min.css": true,
        "**/*.map": true
    },

    "search.followSymlinks": false,
    "search.useIgnoreFiles": true,
    "search.useGlobalIgnoreFiles": true,

    // ─────────────────────────────────────────────────────────────────
    // DISABLE ALL EYE CANDY (Free CPU for Copilot Extension Host)
    // ─────────────────────────────────────────────────────────────────
    "editor.minimap.enabled": false,
    "breadcrumbs.enabled": false,
    "editor.links": false,
    "editor.codeLens": false,
    "editor.occurrencesHighlight": "off",
    "editor.renderWhitespace": "none",
    "editor.renderControlCharacters": false,
    "editor.renderLineHighlight": "none",
    "editor.matchBrackets": "never",
    "editor.selectionHighlight": false,
    "editor.folding": false,
    "editor.foldingHighlight": false,
    "editor.foldingImportsByDefault": false,
    "editor.glyphMargin": false,
    "editor.hover.delay": 1000,
    "editor.hover.sticky": false,
    "editor.inlayHints.enabled": "off",
    "editor.stickyScroll.enabled": false,
    "editor.cursorBlinking": "solid",
    "editor.cursorSmoothCaretAnimation": "off",
    "editor.smoothScrolling": false,
    "editor.guides.indentation": false,
    "editor.guides.bracketPairs": false,
    "editor.guides.highlightActiveIndentation": false,
    "editor.bracketPairColorization.enabled": false,
    "editor.semanticHighlighting.enabled": false,
    "editor.tokenColorCustomizations": {},

    // ─────────────────────────────────────────────────────────────────
    // TYPESCRIPT: Feed the AI Maximum Context
    // ─────────────────────────────────────────────────────────────────
    "typescript.tsserver.log": "off",
    "typescript.tsserver.trace": "off",
    "typescript.tsserver.watchOptions": {
        "watchFile": "useFsEvents",
        "watchDirectory": "useFsEvents",
        "fallbackPolling": "dynamicPriorityPolling",
        "synchronousWatchDirectory": false,
        "excludeDirectories": [
            "**/node_modules",
            "**/dist",
            "**/build",
            "**/out",
            "**/.git",
            "**/coverage"
        ]
    },
    "typescript.tsserver.experimental.enableProjectDiagnostics": false,
    "typescript.disableAutomaticTypeAcquisition": true,
    "typescript.preferences.includePackageJsonAutoImports": "off",
    "typescript.workspaceSymbols.scope": "currentProject",
    "typescript.suggest.includeCompletionsForModuleExports": true,
    "typescript.suggest.autoImports": true,
    "typescript.preferences.importModuleSpecifier": "relative",

    // ─────────────────────────────────────────────────────────────────
    // PYTHON/PYLANCE: Full Indexing for AI Context
    // ─────────────────────────────────────────────────────────────────
    "python.analysis.memory.keepLibraryAst": true,
    "python.analysis.indexing": true,
    "python.analysis.persistAllIndices": true,
    "python.analysis.autoSearchPaths": true,
    "python.analysis.diagnosticMode": "workspace",
    "python.analysis.typeCheckingMode": "basic",
    "python.analysis.useLibraryCodeForTypes": true,

    // ─────────────────────────────────────────────────────────────────
    // GIT: Minimal Overhead
    // ─────────────────────────────────────────────────────────────────
    "git.enabled": true,
    "git.autorefresh": false,
    "git.decorations.enabled": false,
    "git.enableStatusBarSync": false,
    "scm.diffDecorations": "none",

    // ─────────────────────────────────────────────────────────────────
    // EXTENSIONS & TELEMETRY
    // ─────────────────────────────────────────────────────────────────
    "extensions.autoUpdate": false,
    "extensions.autoCheckUpdates": false,
    "update.mode": "manual",
    "telemetry.telemetryLevel": "off",
    "workbench.enableExperiments": false,
    "workbench.settings.enableNaturalLanguageSearch": false,

    // ─────────────────────────────────────────────────────────────────
    // TERMINAL: GPU Accelerated
    // ─────────────────────────────────────────────────────────────────
    "terminal.integrated.enablePersistentSessions": false,
    "terminal.integrated.persistentSessionReviveProcess": "never",
    "terminal.integrated.gpuAcceleration": "on",

    // ─────────────────────────────────────────────────────────────────
    // LARGE FILES
    // ─────────────────────────────────────────────────────────────────
    "editor.largeFileOptimizations": false,
    "editor.maxTokenizationLineLength": 100000,
    "diffEditor.maxFileSize": 100
}
```

---

## 3️⃣ CONTEXT-AWARE TSCONFIG

### Root tsconfig.json (Monorepo)

```json
{
    "compilerOptions": {
        // Speed: Incremental builds
        "incremental": true,
        "tsBuildInfoFile": "./.tsbuildinfo",
        "composite": true,
        
        // Speed: Skip validation of node_modules
        "skipLibCheck": true,
        "skipDefaultLibCheck": true,
        
        // AI Navigation: Absolute imports
        "baseUrl": ".",
        "paths": {
            "@/*": ["src/*"],
            "@components/*": ["src/components/*"],
            "@features/*": ["src/features/*"],
            "@hooks/*": ["src/hooks/*"],
            "@utils/*": ["src/utils/*"],
            "@services/*": ["src/services/*"],
            "@types/*": ["src/types/*"],
            "@api/*": ["src/api/*"],
            "@shared/*": ["packages/shared/src/*"]
        },
        
        // Module Resolution
        "moduleResolution": "bundler",
        "resolveJsonModule": true,
        "esModuleInterop": true,
        "allowSyntheticDefaultImports": true,
        
        // Performance: Don't load unused projects
        "disableReferencedProjectLoad": true,
        "disableSolutionSearching": true,
        "disableSourceOfProjectReferenceRedirect": true
    },
    
    // AI Focus: Only index source code
    "include": [
        "src/**/*.ts",
        "src/**/*.tsx",
        "src/**/*.js",
        "src/**/*.jsx",
        "packages/*/src/**/*.ts",
        "packages/*/src/**/*.tsx"
    ],
    
    // AI Ignore: Exclude everything else
    "exclude": [
        "node_modules",
        "dist",
        "build",
        "out",
        ".next",
        "coverage",
        "**/*.spec.ts",
        "**/*.test.ts",
        "**/__tests__/**",
        "**/__mocks__/**",
        "**/*.stories.ts",
        "**/*.stories.tsx",
        "**/storybook/**",
        "**/e2e/**",
        "**/cypress/**",
        "**/playwright/**"
    ],
    
    // Monorepo: Project References
    "references": [
        { "path": "./packages/core" },
        { "path": "./packages/ui" },
        { "path": "./packages/api" },
        { "path": "./packages/shared" }
    ]
}
```

### Per-Package tsconfig.json

```json
{
    "extends": "../../tsconfig.json",
    "compilerOptions": {
        "composite": true,
        "rootDir": "./src",
        "outDir": "./dist",
        "tsBuildInfoFile": "./.tsbuildinfo"
    },
    "include": ["src/**/*"],
    "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

---

## 4️⃣ WINDOWS DEFENDER EXCLUSIONS

### One-Line Command (Run as Admin)

```powershell
# COPY THIS ENTIRE BLOCK - Run in Elevated PowerShell
Add-MpPreference -ExclusionProcess "Code.exe","node.exe","python.exe","git.exe","tsc.exe","eslint.exe","npx.exe","npm.exe","pnpm.exe"; Add-MpPreference -ExclusionPath "C:\Dev","$env:LOCALAPPDATA\Programs\Microsoft VS Code","$env:APPDATA\npm","$env:APPDATA\Code","$env:LOCALAPPDATA\Microsoft\TypeScript","$env:TEMP\vscode-typescript"; Write-Host "✅ Defender exclusions applied!" -ForegroundColor Green
```

### Verification

```powershell
# Check what's excluded
Get-MpPreference | Select-Object -ExpandProperty ExclusionProcess
Get-MpPreference | Select-Object -ExpandProperty ExclusionPath
```

---

## 5️⃣ COPILOT-SPECIFIC STRATEGY

### Custom Instructions (.github/copilot-instructions.md)

Create this file in your repo root:

```markdown
# Copilot Instructions

## Project Context
- This is an Enterprise TypeScript Monorepo
- Uses pnpm workspaces with packages in `/packages/*`
- Frontend: React 18 + TypeScript + Vite
- Backend: FastAPI + Python 3.13 + SQLAlchemy
- State: Redux Toolkit + RTK Query

## Code Style
- Use functional components with hooks
- Prefer named exports over default exports
- Use absolute imports: `@features/`, `@components/`, `@hooks/`
- Follow Google TypeScript Style Guide
- Python: Use Google-style docstrings

## Folder Structure
```
src/
├── features/       # Feature-based modules
├── components/     # Shared UI components
├── hooks/          # Custom React hooks
├── services/       # API services
├── utils/          # Utility functions
├── types/          # TypeScript interfaces
└── api/            # RTK Query endpoints
```

## Patterns
- Use `use${Feature}` for custom hooks
- Use `${Feature}Service` for API services
- Use `${Feature}Slice` for Redux slices
- Prefer composition over inheritance

## Testing
- Tests live next to source files: `*.test.ts`
- Use React Testing Library for components
- Use pytest for Python

## Do NOT
- Generate code for `node_modules/` or `dist/`
- Suggest deprecated React lifecycle methods
- Use `any` type unless absolutely necessary
- Create circular dependencies between packages
```

### Copilot Settings (settings.json)

```json
{
    "github.copilot.chat.scopeSelection": true,
    "github.copilot.chat.useProjectTemplates": true,
    "github.copilot.chat.localeOverride": "en",
    "github.copilot.chat.runCommand.enabled": true,
    "github.copilot.chat.terminalChatLocation": "terminal"
}
```

### Preventing Hallucinated Folder Structures

1. **Keep a `.copilot-ignore`** (if supported) or use `.gitignore`:
```
node_modules/
dist/
build/
coverage/
.next/
*.log
```

2. **Always use `@workspace` with specific paths:**
```
@workspace /src/features Tell me about the auth feature
```

3. **Pin context with `#file`:**
```
#file:src/types/index.ts Generate a new interface for WorkOrder
```

---

## 6️⃣ OS TUNING: DEV DRIVE (ReFS)

### Step 1: Create Dev Drive

1. **Open Settings** → System → Storage → Disks & Volumes
2. Click **Create Dev Drive**
3. Choose size: 200GB minimum (500GB recommended)
4. Format: ReFS (automatic)
5. Mount as: `D:` or `Dev:`

### Step 2: Move Project

```powershell
# Move project to Dev Drive
Move-Item -Path "C:\Dev\SMMS" -Destination "D:\Dev\SMMS"

# Create symlink for compatibility (optional)
New-Item -ItemType Junction -Path "C:\Dev\SMMS" -Target "D:\Dev\SMMS"
```

### Step 3: Configure VS Code Workspace

Open VS Code with the Dev Drive path:
```powershell
code "D:\Dev\SMMS"
```

### Expected Performance Gain

| Metric | NTFS | ReFS (Dev Drive) | Improvement |
|--------|------|------------------|-------------|
| File indexing | 100% | ~70% | **30% faster** |
| npm install | 100% | ~60% | **40% faster** |
| TypeScript compile | 100% | ~75% | **25% faster** |
| Git operations | 100% | ~80% | **20% faster** |

---

## 📊 DIAGNOSTIC THRESHOLDS

### Copilot Extension Host Performance

Check in: **Help → Process Explorer**

| Process | Target RAM | Warning | Critical |
|---------|------------|---------|----------|
| `extensionHost` | <4GB | 4-8GB | >8GB |
| `tsserver` | <16GB | 16-32GB | >32GB |
| Copilot Language Server | <2GB | 2-4GB | >4GB |

### TS Server Latency (Acceptable)

| Operation | Target | Degraded | Unusable |
|-----------|--------|----------|----------|
| `completionInfo` | <50ms | 50-150ms | >150ms |
| `quickinfo` | <30ms | 30-100ms | >100ms |
| `definition` | <20ms | 20-75ms | >75ms |
| `references` | <100ms | 100-500ms | >500ms |
| `@workspace search` | <500ms | 500ms-2s | >2s |

### Enable TS Server Logging (Debug Only)

```json
{
    "typescript.tsserver.log": "verbose",
    "typescript.tsserver.trace": "messages"
}
```

Log location: `%TEMP%\vscode-typescript\tsserver.log`

---

## 🚀 QUICK APPLY SCRIPT

```powershell
# Run in PowerShell (as Admin for Defender, regular for rest)

Write-Host "=== Applying AI-First VS Code Configuration ===" -ForegroundColor Cyan

# 1. argv.json (V8 tuning)
$argvContent = '{"enable-crash-reporter":true,"js-flags":"--max-old-space-size=86016 --max-semi-space-size=1024 --optimize-for-size=false --concurrent-marking --parallel-compaction --incremental-marking"}'
Set-Content "$env:APPDATA\Code\User\argv.json" $argvContent
Write-Host "✅ V8 tuning applied (86GB heap)" -ForegroundColor Green

# 2. NODE_OPTIONS
[Environment]::SetEnvironmentVariable("NODE_OPTIONS", "--max-old-space-size=86016 --max-semi-space-size=1024", "User")
Write-Host "✅ NODE_OPTIONS set" -ForegroundColor Green

# 3. UV_THREADPOOL_SIZE (for libuv async I/O)
[Environment]::SetEnvironmentVariable("UV_THREADPOOL_SIZE", "24", "User")
Write-Host "✅ UV_THREADPOOL_SIZE set to 24" -ForegroundColor Green

Write-Host ""
Write-Host "=== MANUAL STEPS ===" -ForegroundColor Yellow
Write-Host "1. Copy settings from AI-FIRST-VSCODE-CONFIG.md to settings.json"
Write-Host "2. Run Defender exclusions as Admin (see Section 4)"
Write-Host "3. Restart VS Code"
Write-Host "4. (Optional) Create Dev Drive for 30% faster I/O"
```

---

## ✅ VERIFICATION CHECKLIST

- [ ] `argv.json` has 86GB heap configured
- [ ] `NODE_OPTIONS` environment variable set
- [ ] Defender exclusions applied (Admin PowerShell)
- [ ] `settings.json` updated with AI-first config
- [ ] `tsconfig.json` has path aliases and project references
- [ ] `.github/copilot-instructions.md` created
- [ ] VS Code restarted
- [ ] Process Explorer shows <50% of 86GB usage at idle

---

**Last Updated:** January 2, 2026  
**Target Hardware:** 96GB RAM / i9-14900HX / RTX 4090 / Windows 11  
**Workflow:** Prompt-First with GitHub Copilot
