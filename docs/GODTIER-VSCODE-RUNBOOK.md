# 🔥 VS CODE GOD-TIER OPTIMIZATION RUNBOOK

**Hardware Profile:** 96GB RAM | Intel i9-14900HX | NVIDIA RTX 4090 | Windows 11  
**Target:** 90% RAM utilization (~86GB) | Sub-50ms TS Server latency | Zero GC stutter

---

## 📋 PRE-FLIGHT CHECKLIST

- [ ] Backup current settings
- [ ] Close all VS Code windows
- [ ] Run PowerShell as Administrator for Defender exclusions
- [ ] Apply changes in order (1 → 6)
- [ ] Restart VS Code after each section

---

## 1️⃣ V8 ENGINE TUNING (argv.json)

**Location:** `%APPDATA%\Code\User\argv.json`

```json
{
    "enable-crash-reporter": true,
    "js-flags": "--max-old-space-size=86016 --max-semi-space-size=1024 --optimize-for-size=false"
}
```

**Flag Breakdown:**
| Flag | Value | Purpose |
|------|-------|---------|
| `--max-old-space-size` | 86016 MB (84GB) | Main heap limit |
| `--max-semi-space-size` | 1024 MB (1GB) | Nursery size for faster minor GC |
| `--optimize-for-size=false` | - | Prefer speed over memory efficiency |

**Expected Impact:** Eliminates "Stop-The-World" GC pauses >500ms

---

## 2️⃣ VS CODE SETTINGS (settings.json)

**Location:** `%APPDATA%\Code\User\settings.json`

### Memory Allocation
```json
{
    "files.maxMemoryForLargeFilesMB": 32768,
    "typescript.tsserver.maxTsServerMemory": 32768
}
```

### File Watcher Exclusions (Critical for Windows NTFS)
```json
{
    "files.watcherExclude": {
        "**/node_modules/**": true,
        "**/.git/objects/**": true,
        "**/.git/subtree-cache/**": true,
        "**/dist/**": true,
        "**/build/**": true,
        "**/.next/**": true,
        "**/out/**": true,
        "**/.venv*/**": true,
        "**/venv/**": true,
        "**/__pycache__/**": true,
        "**/.pytest_cache/**": true,
        "**/coverage/**": true,
        "**/.nyc_output/**": true,
        "**/tmp/**": true,
        "**/temp/**": true,
        "**/.cache/**": true,
        "**/logs/**": true,
        "**/*.log": true,
        "**/package-lock.json": true,
        "**/yarn.lock": true,
        "**/pnpm-lock.yaml": true
    }
}
```

### Disable UI Re-renders (Main Thread Relief)
```json
{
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
    "editor.glyphMargin": false,
    "editor.hover.delay": 500,
    "editor.inlayHints.enabled": "off",
    "editor.stickyScroll.enabled": false,
    "editor.cursorBlinking": "solid",
    "editor.cursorSmoothCaretAnimation": "off",
    "editor.smoothScrolling": false
}
```

### TypeScript Server Optimization
```json
{
    "typescript.tsserver.log": "off",
    "typescript.tsserver.trace": "off",
    "typescript.tsserver.watchOptions": {
        "watchFile": "useFsEvents",
        "watchDirectory": "useFsEvents",
        "fallbackPolling": "dynamicPriorityPolling",
        "synchronousWatchDirectory": false,
        "excludeDirectories": ["**/node_modules", "**/dist", "**/.git"]
    },
    "typescript.disableAutomaticTypeAcquisition": true,
    "typescript.preferences.includePackageJsonAutoImports": "off",
    "typescript.workspaceSymbols.scope": "currentProject",
    "typescript.suggest.includeCompletionsForModuleExports": false,
    "typescript.suggest.autoImports": false
}
```

---

## 3️⃣ TSCONFIG OPTIMIZATION

### Root tsconfig.json
```json
{
    "compilerOptions": {
        "incremental": true,
        "tsBuildInfoFile": "./.tsbuildinfo",
        "composite": true,
        "skipLibCheck": true,
        "disableReferencedProjectLoad": true
    },
    "exclude": [
        "node_modules",
        "dist",
        "build",
        ".next",
        "out",
        "coverage",
        "**/*.spec.ts",
        "**/*.test.ts",
        "**/__tests__/**",
        "**/__mocks__/**"
    ]
}
```

### Project References (Monorepo)
```json
{
    "references": [
        { "path": "./packages/core" },
        { "path": "./packages/ui" },
        { "path": "./packages/api" }
    ]
}
```

---

## 4️⃣ WINDOWS 11 / OS LAYER

### Windows Defender Exclusions (Run as Admin)
```powershell
# Process Exclusions
Add-MpPreference -ExclusionProcess "Code.exe"
Add-MpPreference -ExclusionProcess "node.exe"
Add-MpPreference -ExclusionProcess "python.exe"
Add-MpPreference -ExclusionProcess "git.exe"
Add-MpPreference -ExclusionProcess "tsc.exe"
Add-MpPreference -ExclusionProcess "eslint.exe"
Add-MpPreference -ExclusionProcess "npx.exe"
Add-MpPreference -ExclusionProcess "npm.exe"

# Path Exclusions
Add-MpPreference -ExclusionPath "C:\Dev"
Add-MpPreference -ExclusionPath "$env:LOCALAPPDATA\Programs\Microsoft VS Code"
Add-MpPreference -ExclusionPath "$env:APPDATA\npm"
Add-MpPreference -ExclusionPath "$env:APPDATA\Code"
Add-MpPreference -ExclusionPath "$env:LOCALAPPDATA\Microsoft\TypeScript"

# Verify
Get-MpPreference | Select-Object -ExpandProperty ExclusionProcess
Get-MpPreference | Select-Object -ExpandProperty ExclusionPath
```

### Dev Drive (ReFS) - Optional but Recommended
```powershell
# Create a Dev Drive (requires Windows 11 22H2+)
# Settings → System → Storage → Disks & Volumes → Create Dev Drive
# Move project folders to D:\Dev (ReFS optimized for dev workloads)
```

### Environment Variables
```powershell
# Add to System Environment Variables
[Environment]::SetEnvironmentVariable("NODE_OPTIONS", "--max-old-space-size=32768", "User")
[Environment]::SetEnvironmentVariable("TSC_COMPILE_ON_ERROR", "true", "User")
```

---

## 5️⃣ EXTENSION AUDIT

### 🔴 HIGH-COST EXTENSIONS (Disable or Configure)

| Extension | Issue | Solution |
|-----------|-------|----------|
| **GitLens** | Heavy Git operations | Use `"gitlens.mode": "zen"` or disable |
| **Error Lens** | Re-renders on every keystroke | `"errorLens.delay": 1000` |
| **GitHub Copilot** | Network latency | Keep enabled, essential |
| **ESLint** | Runs on every save | `"eslint.run": "onSave"` |
| **Prettier** | Runs on every save | `"editor.formatOnSave": false` |
| **Import Cost** | Calculates on every file | Disable |
| **Bracket Pair Colorizer** | Built into VS Code | Uninstall (use native) |
| **Indent Rainbow** | Re-renders constantly | Disable |

### GitLens Optimization
```json
{
    "gitlens.mode": "zen",
    "gitlens.hovers.enabled": false,
    "gitlens.currentLine.enabled": false,
    "gitlens.codeLens.enabled": false,
    "gitlens.statusBar.enabled": false,
    "gitlens.views.repositories.files.layout": "tree",
    "gitlens.graph.minimap.enabled": false
}
```

### ESLint Optimization
```json
{
    "eslint.run": "onSave",
    "eslint.probe": ["javascript", "typescript", "typescriptreact"],
    "eslint.validate": ["javascript", "typescript", "typescriptreact"]
}
```

---

## 6️⃣ DIAGNOSTIC THRESHOLDS

### Acceptable TS Server Latencies

| Operation | Target | Warning | Critical |
|-----------|--------|---------|----------|
| `completionInfo` | <50ms | 50-100ms | >100ms |
| `quickinfo` | <30ms | 30-75ms | >75ms |
| `definition` | <20ms | 20-50ms | >50ms |
| `references` | <100ms | 100-300ms | >300ms |
| `semanticDiagnosticsSync` | <200ms | 200-500ms | >500ms |

### Enable TS Server Logging (Temporary Debugging)
```json
{
    "typescript.tsserver.log": "verbose",
    "typescript.tsserver.trace": "messages"
}
```

**Log Location:** `%TEMP%\vscode-typescript\tsserver.log`

### Monitoring Commands
```powershell
# Check VS Code memory usage
Get-Process | Where-Object {$_.ProcessName -like "*code*"} | 
    Sort-Object WorkingSet64 -Descending | 
    Select-Object ProcessName, @{N='RAM_GB';E={[math]::Round($_.WorkingSet64/1GB,2)}} | 
    Format-Table

# Check total allocation
$total = (Get-Process | Where-Object {$_.ProcessName -like "*code*"} | 
    Measure-Object WorkingSet64 -Sum).Sum / 1GB
Write-Host "Total VS Code RAM: $([math]::Round($total, 2)) GB"
```

---

## 📊 EXPECTED RESULTS

| Metric | Before | After |
|--------|--------|-------|
| **Max RAM Available** | ~4GB | **86GB** |
| **TS Server Memory** | 3GB | **32GB** |
| **File Watcher Load** | High | **Minimal** |
| **Main Thread GC Pauses** | 200-800ms | **<50ms** |
| **Completion Latency** | 100-300ms | **<50ms** |

---

## ⚠️ TROUBLESHOOTING

### VS Code Still Slow?
1. Check `Help → Process Explorer` for memory hogs
2. Run `Developer: Reload Window`
3. Check TS Server log for errors

### Out of Memory Errors?
1. Reduce `typescript.tsserver.maxTsServerMemory` to 16384
2. Enable `typescript.tsserver.useSyntaxServer": "auto"`

### GC Pauses Still Occurring?
1. Reduce `--max-semi-space-size` to 512
2. Check for memory leaks in extensions

---

## 🔄 QUICK APPLY SCRIPT

```powershell
# Run in PowerShell (not as Admin for settings, Admin for Defender)

# 1. Apply argv.json
$argvContent = '{"enable-crash-reporter":true,"js-flags":"--max-old-space-size=86016 --max-semi-space-size=1024 --optimize-for-size=false"}'
Set-Content "$env:APPDATA\Code\User\argv.json" $argvContent

# 2. Set NODE_OPTIONS
[Environment]::SetEnvironmentVariable("NODE_OPTIONS", "--max-old-space-size=32768", "User")

# 3. Restart VS Code
Write-Host "Settings applied! Restart VS Code to take effect."
```

---

**Last Updated:** January 2, 2026  
**Author:** TDCS AI Advisor  
**Hardware Profile:** God-Tier (96GB/i9-14900HX/RTX4090)
