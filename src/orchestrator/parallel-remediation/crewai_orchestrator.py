"""
CrewAI Parallel Remediation Orchestrator
=========================================

Alternative implementation using CrewAI framework for multi-agent orchestration.
Each agent specializes in a density bucket and works independently.

Architecture:
┌─────────────────────────────────────────────────────────────────────────────┐
│                         CREW (Remediation Team)                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Agent 1   │  │   Agent 2   │  │   Agent 3   │  │   Agent N   │        │
│  │ Density 0-10│  │ Density 11-20│ │ Density 21-30│ │   ...       │        │
│  │             │  │             │  │             │  │             │        │
│  │ Role:       │  │ Role:       │  │ Role:       │  │ Role:       │        │
│  │ CasingFixer │  │ CasingFixer │  │ CasingFixer │  │ CasingFixer │        │
│  │             │  │             │  │             │  │             │        │
│  │ Worktree A  │  │ Worktree B  │  │ Worktree C  │  │ Worktree N  │        │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘        │
│         │               │               │               │                   │
│         ▼               ▼               ▼               ▼                   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                    TASK: Fix Casing Violations                       │   │
│  │  1. Read file in worktree                                           │   │
│  │  2. Apply regex/AST casing fix                                      │   │
│  │  3. Validate with linter                                            │   │
│  │  4. Commit to branch                                                │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│                                    ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │              MANAGER AGENT: Merge & Cleanup                          │   │
│  │  1. Collect all branch results                                      │   │
│  │  2. Merge successful branches to main                               │   │
│  │  3. Report summary                                                  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘

Usage:
    python crewai_orchestrator.py --repo /path/to/repo --registry debt-registry.json
    python crewai_orchestrator.py --dry-run
"""

from __future__ import annotations

import asyncio
import json
import os
import re
import shutil
import subprocess
import tempfile
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional, Type

from crewai import Agent, Crew, Process, Task
from crewai.tools import BaseTool
from pydantic import BaseModel, Field
from rich.console import Console
from rich.progress import Progress, SpinnerColumn, TextColumn, BarColumn
from rich.table import Table

console = Console()


# =============================================================================
# DATA MODELS
# =============================================================================

@dataclass
class DebtItem:
    """Represents a single debt item from the registry."""
    fingerprint: str
    file: str
    type: str
    subtype: str
    severity: str
    status: str
    description: str
    start_line: int
    end_line: Optional[int]
    churn_score: int = 0
    debt_density: float = 0.0
    
    @classmethod
    def from_dict(cls, data: dict) -> "DebtItem":
        return cls(
            fingerprint=data.get("fingerprint", ""),
            file=data.get("file", ""),
            type=data.get("type", ""),
            subtype=data.get("subtype", ""),
            severity=data.get("severity", "MEDIUM"),
            status=data.get("status", "IDENTIFIED"),
            description=data.get("description", ""),
            start_line=data.get("startLine", 0),
            end_line=data.get("endLine"),
            churn_score=data.get("churnScore", 0),
            debt_density=data.get("debtDensity", 0.0),
        )


@dataclass
class DensityBucket:
    """A bucket of debt items grouped by density range."""
    bucket_id: str
    density_min: int
    density_max: int
    items: List[DebtItem] = field(default_factory=list)
    worktree_path: Optional[Path] = None
    branch_name: Optional[str] = None


# =============================================================================
# CREWAI TOOLS
# =============================================================================

class CasingFixInput(BaseModel):
    """Input schema for casing fix tool."""
    file_path: str = Field(description="Path to the file to fix")
    old_name: str = Field(description="The incorrect identifier name")
    new_name: str = Field(description="The corrected identifier name")
    worktree_path: str = Field(description="Path to the git worktree")


class CasingFixTool(BaseTool):
    """Tool for fixing casing violations in files."""
    
    name: str = "fix_casing_violation"
    description: str = "Fix a casing violation in a file by replacing an identifier"
    args_schema: Type[BaseModel] = CasingFixInput
    
    def _run(
        self,
        file_path: str,
        old_name: str,
        new_name: str,
        worktree_path: str
    ) -> str:
        """Execute the casing fix."""
        try:
            full_path = Path(worktree_path) / file_path
            
            if not full_path.exists():
                return f"ERROR: File not found: {file_path}"
            
            content = full_path.read_text(encoding='utf-8')
            
            # Apply word-boundary-aware replacement
            pattern = re.compile(rf'\b{re.escape(old_name)}\b')
            new_content = pattern.sub(new_name, content)
            
            if new_content != content:
                full_path.write_text(new_content, encoding='utf-8')
                return f"SUCCESS: Fixed '{old_name}' -> '{new_name}' in {file_path}"
            else:
                return f"NO_CHANGE: Pattern '{old_name}' not found in {file_path}"
                
        except Exception as e:
            return f"ERROR: {str(e)}"


class GitCommitInput(BaseModel):
    """Input schema for git commit tool."""
    worktree_path: str = Field(description="Path to the git worktree")
    files: List[str] = Field(description="List of files to commit")
    message: str = Field(description="Commit message")


class GitCommitTool(BaseTool):
    """Tool for committing changes in a worktree."""
    
    name: str = "git_commit"
    description: str = "Stage and commit changes to files in a git worktree"
    args_schema: Type[BaseModel] = GitCommitInput
    
    def _run(self, worktree_path: str, files: List[str], message: str) -> str:
        """Execute git commit."""
        try:
            worktree = Path(worktree_path)
            
            # Stage files
            for file in files:
                subprocess.run(
                    ["git", "add", file],
                    cwd=worktree,
                    check=True,
                    capture_output=True
                )
            
            # Commit
            result = subprocess.run(
                ["git", "commit", "-m", message],
                cwd=worktree,
                capture_output=True,
                text=True
            )
            
            if result.returncode == 0:
                # Get commit SHA
                sha_result = subprocess.run(
                    ["git", "rev-parse", "HEAD"],
                    cwd=worktree,
                    capture_output=True,
                    text=True,
                    check=True
                )
                return f"SUCCESS: Committed {sha_result.stdout.strip()[:8]}"
            else:
                return f"ERROR: {result.stderr}"
                
        except Exception as e:
            return f"ERROR: {str(e)}"


class ValidateFileInput(BaseModel):
    """Input schema for file validation tool."""
    file_path: str = Field(description="Path to the file to validate")
    worktree_path: str = Field(description="Path to the git worktree")


class ValidateFileTool(BaseTool):
    """Tool for validating file syntax after fixes."""
    
    name: str = "validate_file"
    description: str = "Validate a file's syntax using appropriate linter"
    args_schema: Type[BaseModel] = ValidateFileInput
    
    def _run(self, file_path: str, worktree_path: str) -> str:
        """Execute validation."""
        try:
            full_path = Path(worktree_path) / file_path
            ext = full_path.suffix.lower()
            
            if ext == ".py":
                result = subprocess.run(
                    ["python", "-m", "py_compile", str(full_path)],
                    capture_output=True,
                    text=True
                )
            elif ext in (".ts", ".tsx"):
                result = subprocess.run(
                    ["npx", "tsc", "--noEmit", str(full_path)],
                    capture_output=True,
                    text=True
                )
            elif ext in (".js", ".jsx"):
                result = subprocess.run(
                    ["npx", "eslint", str(full_path)],
                    capture_output=True,
                    text=True
                )
            else:
                return "SKIPPED: No validator for this file type"
            
            if result.returncode == 0:
                return "VALID: File syntax is correct"
            else:
                return f"INVALID: {result.stderr or result.stdout}"
                
        except FileNotFoundError:
            return "SKIPPED: Validator not available"
        except Exception as e:
            return f"ERROR: {str(e)}"


# =============================================================================
# WORKTREE MANAGER
# =============================================================================

class WorktreeManager:
    """Manages git worktrees for parallel processing."""
    
    def __init__(self, repo_path: Path):
        self.repo_path = repo_path
        self.base_dir = Path(tempfile.mkdtemp(prefix="crewai_worktrees_"))
        self.worktrees: Dict[str, Path] = {}
    
    def create(self, bucket_id: str, branch_name: str) -> Path:
        """Create a worktree for a bucket."""
        worktree_path = self.base_dir / f"wt_{bucket_id}"
        
        # Create branch
        try:
            subprocess.run(
                ["git", "branch", "-D", branch_name],
                cwd=self.repo_path,
                capture_output=True
            )
        except:
            pass
        
        subprocess.run(
            ["git", "branch", branch_name],
            cwd=self.repo_path,
            check=True,
            capture_output=True
        )
        
        # Create worktree
        subprocess.run(
            ["git", "worktree", "add", str(worktree_path), branch_name],
            cwd=self.repo_path,
            check=True,
            capture_output=True
        )
        
        self.worktrees[bucket_id] = worktree_path
        return worktree_path
    
    def merge(self, branch_name: str, target: str = "main") -> bool:
        """Merge a branch into target."""
        try:
            subprocess.run(
                ["git", "checkout", target],
                cwd=self.repo_path,
                check=True,
                capture_output=True
            )
            subprocess.run(
                ["git", "merge", "--no-ff", "-m", f"Merge {branch_name}", branch_name],
                cwd=self.repo_path,
                check=True,
                capture_output=True
            )
            return True
        except:
            return False
    
    def cleanup(self):
        """Remove all worktrees."""
        for bucket_id, path in list(self.worktrees.items()):
            try:
                subprocess.run(
                    ["git", "worktree", "remove", str(path), "--force"],
                    cwd=self.repo_path,
                    capture_output=True
                )
            except:
                pass
        
        if self.base_dir.exists():
            shutil.rmtree(self.base_dir, ignore_errors=True)


# =============================================================================
# CREWAI AGENTS AND TASKS
# =============================================================================

def create_casing_fixer_agent(bucket: DensityBucket) -> Agent:
    """Create an agent for fixing casing violations in a density bucket."""
    
    return Agent(
        role=f"Casing Violation Fixer (Density {bucket.density_min}-{bucket.density_max})",
        goal=f"Fix all {len(bucket.items)} casing violations in density bucket {bucket.bucket_id}",
        backstory=f"""You are a specialized code quality agent responsible for fixing 
        casing violations in files with debt density between {bucket.density_min} and {bucket.density_max}.
        
        You work in your own git worktree at {bucket.worktree_path} to avoid conflicts with other agents.
        Your branch is {bucket.branch_name}.
        
        For each file:
        1. Apply the casing fix (snake_case ↔ camelCase as needed)
        2. Validate the file syntax
        3. Commit the change atomically
        
        Be precise and careful. Only fix what needs fixing.""",
        tools=[CasingFixTool(), ValidateFileTool(), GitCommitTool()],
        verbose=True,
        allow_delegation=False
    )


def create_merger_agent() -> Agent:
    """Create the manager agent that merges all branches."""
    
    return Agent(
        role="Merge Manager",
        goal="Merge all successful casing fix branches back to main",
        backstory="""You are the merge manager responsible for combining all the work 
        done by the casing fixer agents. You review the results from each bucket,
        merge successful branches, and report the final summary.""",
        verbose=True,
        allow_delegation=False
    )


def create_fix_task(bucket: DensityBucket, agent: Agent) -> Task:
    """Create a task for fixing violations in a bucket."""
    
    # Build file list with violations
    file_violations = {}
    for item in bucket.items:
        if item.file not in file_violations:
            file_violations[item.file] = []
        file_violations[item.file].append(item)
    
    violations_text = "\n".join([
        f"- {file}: {len(items)} violations"
        for file, items in file_violations.items()
    ])
    
    return Task(
        description=f"""Fix casing violations in the following files:

{violations_text}

For each violation:
1. Parse the description to find old_name and new_name
2. Use fix_casing_violation tool to apply the fix
3. Use validate_file tool to check syntax
4. Use git_commit tool to commit the change

Worktree path: {bucket.worktree_path}
Branch: {bucket.branch_name}

Report the number of files fixed and any errors.""",
        expected_output="Summary of files fixed, validation results, and commit SHAs",
        agent=agent
    )


# =============================================================================
# MAIN ORCHESTRATOR
# =============================================================================

class CrewAIOrchestrator:
    """Main orchestrator using CrewAI framework."""
    
    def __init__(
        self,
        repo_path: Path,
        registry_path: Path,
        dry_run: bool = False
    ):
        self.repo_path = repo_path
        self.registry_path = registry_path
        self.dry_run = dry_run
        self.worktree_manager: Optional[WorktreeManager] = None
        self.buckets: List[DensityBucket] = []
    
    def load_registry(self) -> List[DebtItem]:
        """Load casing violations from registry."""
        console.print("[bold blue]📂 Loading debt registry...[/bold blue]")
        
        with open(self.registry_path, 'r') as f:
            data = json.load(f)
        
        items = data.get("items", [])
        
        # Filter to casing violations only
        casing_violations = [
            DebtItem.from_dict(item)
            for item in items
            if item.get("subtype") == "CASING_VIOLATION"
            and item.get("status") != "RESOLVED"
        ]
        
        # Sort by churn (descending)
        casing_violations.sort(key=lambda x: x.churn_score, reverse=True)
        
        console.print(f"   Found [yellow]{len(casing_violations)}[/yellow] casing violations")
        return casing_violations
    
    def create_buckets(self, items: List[DebtItem]) -> List[DensityBucket]:
        """Create density buckets from items."""
        console.print("[bold blue]📊 Creating density buckets...[/bold blue]")
        
        bucket_size = 10
        max_density = max((item.debt_density for item in items), default=0)
        buckets = []
        
        for i in range(0, int(max_density) + bucket_size, bucket_size):
            bucket = DensityBucket(
                bucket_id=f"d{i}_{i + bucket_size - 1}",
                density_min=i,
                density_max=i + bucket_size - 1,
                branch_name=f"fix/casing-crew-{i}-{i + bucket_size - 1}"
            )
            
            for item in items:
                if i <= item.debt_density < i + bucket_size:
                    bucket.items.append(item)
            
            if bucket.items:
                buckets.append(bucket)
        
        # Display summary
        table = Table(title="Density Buckets")
        table.add_column("Bucket", style="cyan")
        table.add_column("Range", style="magenta")
        table.add_column("Items", style="green")
        
        for bucket in buckets:
            table.add_row(
                bucket.bucket_id,
                f"{bucket.density_min}-{bucket.density_max}",
                str(len(bucket.items))
            )
        
        console.print(table)
        
        self.buckets = buckets
        return buckets
    
    def setup_worktrees(self):
        """Create worktrees for each bucket."""
        if self.dry_run:
            console.print("[yellow]   DRY RUN - Skipping worktree creation[/yellow]")
            return
        
        console.print("[bold blue]🌳 Creating git worktrees...[/bold blue]")
        
        self.worktree_manager = WorktreeManager(self.repo_path)
        
        for bucket in self.buckets:
            bucket.worktree_path = self.worktree_manager.create(
                bucket.bucket_id,
                bucket.branch_name
            )
            console.print(f"   Created worktree for {bucket.bucket_id}")
    
    def run_crew(self) -> Dict[str, Any]:
        """Run the CrewAI crew to fix violations."""
        console.print("[bold blue]🚀 Starting CrewAI agents...[/bold blue]")
        
        if self.dry_run:
            console.print("[yellow]   DRY RUN - Would process these buckets:[/yellow]")
            for bucket in self.buckets:
                console.print(f"      - {bucket.bucket_id}: {len(bucket.items)} items")
            return {"dry_run": True, "buckets": len(self.buckets)}
        
        # Create agents and tasks for each bucket
        agents = []
        tasks = []
        
        for bucket in self.buckets:
            agent = create_casing_fixer_agent(bucket)
            task = create_fix_task(bucket, agent)
            agents.append(agent)
            tasks.append(task)
        
        # Create and run crew
        crew = Crew(
            agents=agents,
            tasks=tasks,
            process=Process.sequential,  # Can be Process.hierarchical for complex scenarios
            verbose=True
        )
        
        result = crew.kickoff()
        
        return {"result": result, "buckets_processed": len(self.buckets)}
    
    def merge_and_cleanup(self):
        """Merge all branches and cleanup."""
        if self.dry_run or not self.worktree_manager:
            return
        
        console.print("[bold blue]🔀 Merging branches...[/bold blue]")
        
        for bucket in self.buckets:
            if self.worktree_manager.merge(bucket.branch_name):
                console.print(f"   ✅ Merged {bucket.branch_name}")
            else:
                console.print(f"   ❌ Failed to merge {bucket.branch_name}")
        
        console.print("[bold blue]🧹 Cleaning up...[/bold blue]")
        self.worktree_manager.cleanup()
    
    def run(self):
        """Execute the full orchestration."""
        console.print("\n" + "=" * 60)
        console.print("[bold cyan]  CrewAI Parallel Remediation Orchestrator[/bold cyan]")
        console.print("=" * 60 + "\n")
        
        try:
            # Load and partition
            items = self.load_registry()
            self.create_buckets(items)
            
            # Setup worktrees
            self.setup_worktrees()
            
            # Run crew
            result = self.run_crew()
            
            # Merge and cleanup
            self.merge_and_cleanup()
            
            console.print("\n[bold green]✅ Orchestration complete![/bold green]")
            return result
            
        except Exception as e:
            console.print(f"\n[bold red]❌ Error: {str(e)}[/bold red]")
            if self.worktree_manager:
                self.worktree_manager.cleanup()
            raise


def main():
    """Main entry point."""
    import argparse
    
    parser = argparse.ArgumentParser(description="CrewAI Parallel Remediation Orchestrator")
    parser.add_argument("--repo", type=str, default=".", help="Repository path")
    parser.add_argument("--registry", type=str, default="debt-registry.json", help="Registry path")
    parser.add_argument("--dry-run", action="store_true", help="Preview only")
    
    args = parser.parse_args()
    
    orchestrator = CrewAIOrchestrator(
        repo_path=Path(args.repo).resolve(),
        registry_path=Path(args.registry).resolve(),
        dry_run=args.dry_run
    )
    
    orchestrator.run()


if __name__ == "__main__":
    main()
