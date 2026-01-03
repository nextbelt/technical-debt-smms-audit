# 🚀 Parallel Remediation Orchestrator

A sophisticated multi-agent system for resolving **1,831 casing violations** in parallel using Git worktrees for conflict prevention.

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           ORCHESTRATOR (Main)                               │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  1. Load Debt Registry → Filter CASING_VIOLATION                    │   │
│  │  2. Sort by Churn (descending) → Prioritize hotspots                │   │
│  │  3. Partition into Density Buckets (0-10, 11-20, ...)               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│                    ┌───────────────┴───────────────┐                       │
│                    ▼                               ▼                        │
│  ┌─────────────────────────┐     ┌─────────────────────────┐               │
│  │  WORKER A (Bucket 0-10) │     │  WORKER B (Bucket 11-20)│  ... N workers│
│  │  ┌───────────────────┐  │     │  ┌───────────────────┐  │               │
│  │  │ Git Worktree A    │  │     │  │ Git Worktree B    │  │               │
│  │  │ Branch: fix/cas-A │  │     │  │ Branch: fix/cas-B │  │               │
│  │  └───────────────────┘  │     │  └───────────────────┘  │               │
│  └─────────────────────────┘     └─────────────────────────┘               │
│                    │                               │                        │
│                    └───────────────┬───────────────┘                       │
│                                    ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  FAN-IN: Merge all successful branches → main                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Features

- **LangGraph Orchestration**: State-machine workflow with retry logic
- **CrewAI Alternative**: Multi-agent crew with specialized roles
- **Git Worktrees**: Conflict-free parallel processing
- **Density Buckets**: Intelligent workload partitioning
- **Atomic Operations**: Each fix is validated and committed independently
- **Churn-Sorted Processing**: Hotspots (high churn) processed first

## Installation

```bash
cd src/orchestrator/parallel-remediation

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # Linux/Mac
# or: .venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt
```

## Environment Setup

Create a `.env` file:

```env
ANTHROPIC_API_KEY=sk-ant-...
```

## Usage

### Quick Start (Dry Run)

Preview what would happen without making changes:

```bash
# From TDCS root
python src/orchestrator/parallel-remediation/run.py

# Or directly
python src/orchestrator/parallel-remediation/orchestrator.py --dry-run
```

### Execute Fixes

Actually apply the casing fixes:

```bash
# Using run.py wrapper
python src/orchestrator/parallel-remediation/run.py --execute

# Using orchestrator directly
python src/orchestrator/parallel-remediation/orchestrator.py \
  --repo . \
  --registry debt-registry.json
```

### CrewAI Alternative

Use the CrewAI framework instead of LangGraph:

```bash
python src/orchestrator/parallel-remediation/crewai_orchestrator.py \
  --repo . \
  --registry debt-registry.json \
  --dry-run
```

## How It Works

### 1. Load & Partition

```
Registry (9,964 items)
    │
    ▼ Filter: subtype == "CASING_VIOLATION" && status != "RESOLVED"
    │
    ▼ Sort: churnScore DESC (hotspots first)
    │
    ▼ Partition: density buckets [0-10], [11-20], [21-30], ...
```

### 2. Parallel Processing

Each density bucket gets:
- Its own **Git worktree** (isolated copy of repo)
- Its own **branch** (`fix/casing-density-0-10`, etc.)
- Its own **worker** (async Python task)

Workers process files atomically:
1. Read file from worktree
2. Apply regex/AST casing fix
3. Validate with linter (Python/TypeScript/ESLint)
4. Commit to branch

### 3. Fan-In Merge

After all workers complete:
1. Collect successful branches
2. Merge each into `main` with `--no-ff`
3. Cleanup worktrees

## Configuration

Edit `config.json` to customize:

```json
{
  "orchestrator": {
    "max_parallel_workers": 8,
    "bucket_size": 10,
    "commit_batch_size": 10
  },
  "git": {
    "target_branch": "main",
    "branch_prefix": "fix/casing-density-"
  },
  "validation": {
    "python": { "enabled": true },
    "typescript": { "enabled": true }
  }
}
```

## Output Example

```
============================================================
  LangGraph Parallel Remediation Orchestrator
  Casing Violation Resolution System
============================================================

   Repository: /path/to/repo
   Registry: /path/to/debt-registry.json
   Dry Run: False

📂 Loading debt registry...
   Loaded 9964 total debt items

🔍 Filtering casing violations...
   Found 1831 unresolved casing violations
   Sorted by churn score (highest first)

📊 Creating density buckets...
┌────────────────────┬───────────────┬───────┬──────────────────────────────┐
│ Bucket             │ Density Range │ Items │ Branch                       │
├────────────────────┼───────────────┼───────┼──────────────────────────────┤
│ density_0_9        │ 0-9           │ 523   │ fix/casing-density-0-9       │
│ density_10_19      │ 10-19         │ 412   │ fix/casing-density-10-19     │
│ density_20_29      │ 20-29         │ 298   │ fix/casing-density-20-29     │
│ density_30_39      │ 30-39         │ 187   │ fix/casing-density-30-39     │
│ density_40_49      │ 40-49         │ 156   │ fix/casing-density-40-49     │
│ ...                │ ...           │ ...   │ ...                          │
└────────────────────┴───────────────┴───────┴──────────────────────────────┘
   Created 12 density buckets

🚀 Starting parallel processing...
   Processing 12 buckets in parallel...

✅ Processing Complete
   Files fixed: 1789
   Files failed: 42

🔀 Merging branches...
   ✅ Merged fix/casing-density-0-9
   ✅ Merged fix/casing-density-10-19
   ...

🧹 Cleaning up worktrees...

============================================================
📊 FINAL SUMMARY
============================================================

   Total Casing Violations: 1831
   Files Fixed: 1789
   Files Failed: 42
   Branches Merged: 12

✅ Orchestration completed successfully!
```

## Error Handling

- **File not found**: Logged as error, skipped
- **Validation failure**: Changes reverted, logged
- **Commit failure**: Error reported, continues with next file
- **Merge conflict**: Branch marked as failed, requires manual intervention

## Safety Features

1. **Dry Run Mode**: Preview changes without modifying anything
2. **Git Worktrees**: Each worker has isolated copy, no conflicts
3. **Atomic Commits**: Each file is a separate commit (easy to revert)
4. **Validation Gate**: Syntax check before commit
5. **Churn Priority**: Fix highest-risk files first

## Troubleshooting

### "Git worktree already exists"

```bash
git worktree prune
git worktree list  # Check remaining worktrees
```

### "Branch already exists"

The orchestrator attempts to delete existing branches. If issues persist:

```bash
git branch -D fix/casing-density-0-9  # Delete specific branch
```

### "No casing violations found"

Check that `debt-registry.json` has items with:
- `subtype: "CASING_VIOLATION"`
- `status: not "RESOLVED"`

## Integration with TDCS

After running the orchestrator:

```bash
# Re-scan to update registry
npm run tdcs:scan

# Verify The Ratchet passes
npm run tdcs:gate

# Generate updated report
npm run tdcs:report -- --format html --output reports/debt-dashboard.html
```
