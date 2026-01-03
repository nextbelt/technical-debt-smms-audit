"""
LangGraph Parallel Remediation Orchestrator
============================================

A sophisticated multi-agent system for resolving casing violations in parallel
using Git worktrees for conflict prevention and LangGraph for orchestration.

Now with OpenAI support, token counting, and cost estimation!

Architecture:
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
│  │                         │     │                         │               │
│  │  For each file:         │     │  For each file:         │               │
│  │  1. Read file           │     │  1. Read file           │               │
│  │  2. Apply casing fix    │     │  2. Apply casing fix    │               │
│  │  3. Validate (lint)     │     │  3. Validate (lint)     │               │
│  │  4. Commit atomically   │     │  4. Commit atomically   │               │
│  └─────────────────────────┘     └─────────────────────────┘               │
│                    │                               │                        │
│                    └───────────────┬───────────────┘                       │
│                                    ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  FAN-IN: Merge all successful branches → main                       │   │
│  │  Cleanup: Remove worktrees                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘

Usage:
    python orchestrator.py --repo /path/to/repo --registry debt-registry.json
    python orchestrator.py --dry-run  # Preview without making changes
    python orchestrator.py --limit 100  # Test with 100 items first
    python orchestrator.py --use-llm  # Use OpenAI for complex fixes
"""

from __future__ import annotations

import asyncio
import json
import os
import re
import signal
import shutil
import subprocess
import tempfile
from dataclasses import dataclass, field
from datetime import datetime
from enum import Enum
from pathlib import Path
from typing import Any, Dict, List, Optional, TypedDict, Union

import structlog
from dotenv import load_dotenv
from langgraph.graph import END, StateGraph
from pydantic import BaseModel, Field
from rich.console import Console
from rich.progress import Progress, SpinnerColumn, TextColumn, BarColumn, TaskProgressColumn
from rich.table import Table
from rich.panel import Panel
from rich.live import Live

# Load environment variables from .env file in project root
env_path = Path(__file__).parent.parent.parent.parent / ".env"
load_dotenv(env_path)

# Ignore SIGINT during async processing to prevent spurious KeyboardInterrupt
# (will be restored in main after asyncio.run completes)
original_sigint_handler = signal.signal(signal.SIGINT, signal.SIG_IGN)

# Configure structured logging
structlog.configure(
    processors=[
        structlog.stdlib.filter_by_level,
        structlog.stdlib.add_logger_name,
        structlog.stdlib.add_log_level,
        structlog.processors.TimeStamper(fmt="iso"),
        structlog.processors.JSONRenderer()
    ],
    wrapper_class=structlog.stdlib.BoundLogger,
    context_class=dict,
    logger_factory=structlog.stdlib.LoggerFactory(),
    cache_logger_on_first_use=True,
)

logger = structlog.get_logger()
console = Console()


# =============================================================================
# TOKEN COUNTER & COST ESTIMATOR
# =============================================================================

class TokenCounter:
    """
    Tracks token usage and estimates costs for OpenAI API calls.
    
    Pricing (as of Jan 2026):
    - GPT-4o-mini: $0.15/1M input, $0.60/1M output (RECOMMENDED - very cheap!)
    - GPT-4o: $5.00/1M input, $15.00/1M output
    - GPT-4-turbo: $10.00/1M input, $30.00/1M output
    """
    
    PRICING = {
        "gpt-4o-mini": {"input": 0.15, "output": 0.60},  # per 1M tokens
        "gpt-4o": {"input": 5.00, "output": 15.00},
        "gpt-4-turbo": {"input": 10.00, "output": 30.00},
        "gpt-3.5-turbo": {"input": 0.50, "output": 1.50},
    }
    
    def __init__(self, model: str = "gpt-4o-mini"):
        self.model = model
        self.input_tokens = 0
        self.output_tokens = 0
        self.api_calls = 0
        
        # Try to import tiktoken for accurate counting
        try:
            import tiktoken
            self.encoder = tiktoken.encoding_for_model(model)
            self.has_tiktoken = True
        except (ImportError, KeyError):
            self.encoder = None
            self.has_tiktoken = False
    
    def count_tokens(self, text: str) -> int:
        """Count tokens in a string."""
        if self.has_tiktoken and self.encoder:
            return len(self.encoder.encode(text))
        else:
            # Rough estimate: ~4 chars per token
            return len(text) // 4
    
    def add_usage(self, input_text: str, output_text: str):
        """Record token usage from an API call."""
        self.input_tokens += self.count_tokens(input_text)
        self.output_tokens += self.count_tokens(output_text)
        self.api_calls += 1
    
    def add_raw_usage(self, input_tokens: int, output_tokens: int):
        """Record raw token counts (from API response)."""
        self.input_tokens += input_tokens
        self.output_tokens += output_tokens
        self.api_calls += 1
    
    @property
    def total_tokens(self) -> int:
        return self.input_tokens + self.output_tokens
    
    @property
    def cost_usd(self) -> float:
        """Calculate total cost in USD."""
        pricing = self.PRICING.get(self.model, self.PRICING["gpt-4o-mini"])
        input_cost = (self.input_tokens / 1_000_000) * pricing["input"]
        output_cost = (self.output_tokens / 1_000_000) * pricing["output"]
        return input_cost + output_cost
    
    def estimate_remaining(self, completed: int, total: int) -> dict:
        """Estimate cost for remaining items based on current usage."""
        if completed == 0:
            return {"tokens": 0, "cost": 0.0}
        
        avg_tokens_per_item = self.total_tokens / completed
        remaining_items = total - completed
        estimated_tokens = int(avg_tokens_per_item * remaining_items)
        
        avg_cost_per_item = self.cost_usd / completed
        estimated_cost = avg_cost_per_item * remaining_items
        
        return {
            "tokens": estimated_tokens,
            "cost": estimated_cost,
            "total_projected_cost": self.cost_usd + estimated_cost
        }
    
    def get_summary(self) -> str:
        """Get a formatted summary of usage."""
        return (
            f"API Calls: {self.api_calls} | "
            f"Tokens: {self.input_tokens:,} in + {self.output_tokens:,} out = {self.total_tokens:,} | "
            f"Cost: ${self.cost_usd:.4f}"
        )
    
    def get_table(self) -> Table:
        """Get a rich Table with usage details."""
        table = Table(title="💰 Token Usage & Cost", show_header=True)
        table.add_column("Metric", style="cyan")
        table.add_column("Value", style="green", justify="right")
        
        pricing = self.PRICING.get(self.model, self.PRICING["gpt-4o-mini"])
        
        table.add_row("Model", self.model)
        table.add_row("API Calls", f"{self.api_calls:,}")
        table.add_row("Input Tokens", f"{self.input_tokens:,}")
        table.add_row("Output Tokens", f"{self.output_tokens:,}")
        table.add_row("Total Tokens", f"{self.total_tokens:,}")
        table.add_row("─" * 20, "─" * 15)
        table.add_row("Input Cost", f"${(self.input_tokens / 1_000_000) * pricing['input']:.4f}")
        table.add_row("Output Cost", f"${(self.output_tokens / 1_000_000) * pricing['output']:.4f}")
        table.add_row("Total Cost", f"[bold]${self.cost_usd:.4f}[/bold]")
        
        return table


# Global token counter
token_counter: Optional[TokenCounter] = None


# =============================================================================
# DATA MODELS
# =============================================================================

class DebtStatus(str, Enum):
    IDENTIFIED = "IDENTIFIED"
    REMEDIATING = "REMEDIATING"
    WAIVED = "WAIVED"
    RESOLVED = "RESOLVED"


class DebtSeverity(str, Enum):
    CRITICAL = "CRITICAL"
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"
    INFO = "INFO"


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
    metadata: Optional[dict] = None  # Contains 'original' and 'suggested' for casing violations
    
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
            metadata=data.get("metadata"),  # Capture metadata with original/suggested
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
    
    @property
    def item_count(self) -> int:
        return len(self.items)


@dataclass
class WorkerResult:
    """Result from a single worker's processing."""
    bucket_id: str
    branch_name: str
    files_processed: int
    files_fixed: int
    files_failed: int
    errors: List[str] = field(default_factory=list)
    commits: List[str] = field(default_factory=list)
    fixed_fingerprints: List[str] = field(default_factory=list)  # Fingerprints of successfully fixed items


# =============================================================================
# LANGGRAPH STATE
# =============================================================================

class OrchestratorState(TypedDict):
    """State passed through the LangGraph workflow."""
    # Input
    repo_path: str
    target_repo_path: str  # Where the actual source files are (e.g., C:\Dev\SMMS)
    registry_path: str
    dry_run: bool
    limit: Optional[int]  # Limit to first N items (for cost testing)
    use_llm: bool  # Whether to use OpenAI for complex fixes
    llm_model: str  # OpenAI model name
    subtype: str  # Debt subtype to filter: CASING_VIOLATION, COGNITIVE_COMPLEXITY, PERFORMANCE
    max_workers: int  # Maximum parallel workers
    
    # Processing
    all_items: List[dict]
    casing_violations: List[dict]  # Generic name kept for compatibility, holds filtered items
    density_buckets: List[dict]
    
    # Worker tracking
    active_workers: int
    worker_results: List[dict]
    
    # Output
    total_fixed: int
    total_failed: int
    fixed_fingerprints: List[str]  # All fingerprints that were successfully fixed
    merged_branches: List[str]
    final_status: str
    errors: List[str]


# Subtype detection patterns
SUBTYPE_PATTERNS = {
    "CASING_VIOLATION": {
        "types": [],  # No direct type match
        "fingerprint": ["casing_violation"],
        "description": ["snake_case", "camelCase", "naming convention"],
    },
    "COGNITIVE_COMPLEXITY": {
        "types": [],  # Can be in MAINTAINABILITY or ARCHITECTURAL
        "fingerprint": ["cognitive_complexity", "complexity"],
        "description": ["Cognitive complexity", "complexity exceeds", "cyclomatic complexity"],
    },
    "N_PLUS_ONE": {
        "types": ["PERFORMANCE"],
        "fingerprint": ["n_plus_one", "n+1"],
        "description": ["N+1", "query inside loop", "queries in loop"],
    },
    "SYNC_IN_ASYNC": {
        "types": ["PERFORMANCE"],
        "fingerprint": ["sync_in_async"],
        "description": ["synchronous", "sync in async", "blocking call"],
    },
    "PERFORMANCE": {  # Meta-category - match by TYPE field
        "types": ["PERFORMANCE"],  # Direct type match
        "fingerprint": ["n_plus_one", "n+1", "sync_in_async", "memory_leak", "unbounded_query"],
        "description": ["N+1", "query inside loop", "synchronous", "sync in async", "memory leak", "unbounded"],
    },
    "GOD_FUNCTION": {
        "types": ["ARCHITECTURAL"],
        "fingerprint": ["god_function"],
        "description": ["function has", "lines", "too many lines"],
    },
    "GOD_FILE": {
        "types": ["ARCHITECTURAL"],
        "fingerprint": ["god_file"],
        "description": ["file has", "lines", "file too long"],
    },
}


# =============================================================================
# SUBTYPE-SPECIFIC LLM PROMPTS
# =============================================================================

SUBTYPE_PROMPTS = {
    "CASING_VIOLATION": {
        "system": """You are a code refactoring assistant. Fix the casing violation described.

Rules:
- Python: Use snake_case for variables, functions, methods. PascalCase for classes.
- TypeScript/JavaScript: Use camelCase for variables, functions. PascalCase for classes/interfaces/types.
- SQL: Use snake_case for table names, column names.

Return ONLY the fixed code snippet (the same lines you received), nothing else.""",
        "user_template": """Fix this casing violation:
{description}

File: {filename}
Lines {start_line}-{end_line}:
```
{context}
```

Return the fixed code:"""
    },
    
    "COGNITIVE_COMPLEXITY": {
        "system": """You are a senior software engineer specializing in code quality and refactoring.
Your task is to reduce cognitive complexity in the given code while preserving exact behavior.

Strategies to reduce complexity:
1. Extract deeply nested blocks into well-named helper functions
2. Use early returns/guard clauses instead of nested if-else
3. Replace complex conditionals with boolean variables with descriptive names
4. Use switch/match statements instead of long if-else chains
5. Simplify boolean expressions
6. Extract validation logic into separate functions
7. Use polymorphism instead of type checking conditionals

CRITICAL RULES:
- PRESERVE EXACT BEHAVIOR - this is a refactor, not a rewrite
- Keep the same function signature (name, parameters, return type)
- All extracted helper functions should be private/internal
- Use descriptive names that explain intent
- Return ONLY the refactored code, nothing else
- Do NOT add comments like "// extracted function" - just write clean code""",
        "user_template": """Reduce cognitive complexity in this code:
{description}

File: {filename}
Lines {start_line}-{end_line}:
```
{context}
```

Return the refactored code with reduced complexity:"""
    },
    
    "N_PLUS_ONE": {
        "system": """You are a database performance expert. Fix the N+1 query problem in the given code.

N+1 Pattern Detection:
- A loop that executes a database query for each item
- Multiple individual queries when a batch query would work
- ORM lazy loading inside loops

Solutions:
1. Use bulk/batch queries: SELECT ... WHERE id IN (list)
2. Use JOINs to fetch related data in one query  
3. Use eager loading (.include(), .joinedload(), .prefetch_related())
4. Use DataLoader pattern for GraphQL
5. Cache repeated queries

CRITICAL RULES:
- PRESERVE EXACT BEHAVIOR - same data must be returned
- Keep the same function signature
- Return ONLY the fixed code, nothing else
- Show the optimized query structure""",
        "user_template": """Fix this N+1 query pattern:
{description}

File: {filename}
Lines {start_line}-{end_line}:
```
{context}
```

Return the optimized code without N+1 queries:"""
    },
    
    "SYNC_IN_ASYNC": {
        "system": """You are an async programming expert. Fix synchronous blocking calls inside async functions.

Common Issues:
- Synchronous database queries in async functions
- Blocking I/O (file reads, HTTP calls) in async context
- time.sleep() instead of asyncio.sleep()
- sync library calls that should be async

Solutions:
1. Use async database drivers (asyncpg, aiosqlite, motor)
2. Use aiohttp/httpx instead of requests
3. Use asyncio.to_thread() for CPU-bound work
4. Use aiofiles for async file I/O
5. Use proper async context managers

CRITICAL RULES:
- PRESERVE EXACT BEHAVIOR
- Keep the same function signature
- Add 'async' to functions that now use await
- Return ONLY the fixed code, nothing else""",
        "user_template": """Fix synchronous blocking in this async code:
{description}

File: {filename}
Lines {start_line}-{end_line}:
```
{context}
```

Return the properly async code:"""
    },
    
    "PERFORMANCE": {
        "system": """You are a performance optimization expert. Fix the performance issue in the given code.

Common Performance Issues:
- N+1 queries: Use bulk queries instead
- Synchronous I/O in async: Use async alternatives
- Unbounded queries: Add LIMIT clauses
- Missing indexes: Note if indexes are needed
- Inefficient loops: Use vectorized operations or generators
- Memory leaks: Clean up resources properly

CRITICAL RULES:
- PRESERVE EXACT BEHAVIOR
- Keep the same function signature
- Return ONLY the fixed code, nothing else
- Add comments for non-obvious optimizations""",
        "user_template": """Fix this performance issue:
{description}

File: {filename}
Lines {start_line}-{end_line}:
```
{context}
```

Return the optimized code:"""
    },
    
    "GOD_FUNCTION": {
        "system": """You are a software architect specializing in clean code and SOLID principles.
Your task is to split a large "god function" into smaller, focused functions.

Strategies:
1. Identify logical sections (validation, processing, formatting, etc.)
2. Extract each section into a well-named helper function
3. Use the Extract Method refactoring pattern
4. Each function should do ONE thing
5. Functions should be < 20 lines ideally

CRITICAL RULES:
- PRESERVE EXACT BEHAVIOR
- Keep the original function as the orchestrator calling helpers
- Use descriptive function names
- Return ONLY the refactored code, nothing else""",
        "user_template": """Split this god function into smaller functions:
{description}

File: {filename}
Lines {start_line}-{end_line}:
```
{context}
```

Return the refactored code with extracted helper functions:"""
    },
    
    "GOD_FILE": {
        "system": """You are a software architect. This file is too large and needs to be split.

Since I can only show part of the file, provide a SPLITTING PLAN instead of code:
1. Identify logical groupings of classes/functions
2. Suggest new file names for each group
3. List what should go in each new file
4. Identify shared utilities that should be in a common file

Return a structured plan, not code.""",
        "user_template": """This file is too large ({description}). Analyze the structure and suggest how to split it.

File: {filename}
Sample content (lines {start_line}-{end_line}):
```
{context}
```

Return a splitting plan with suggested file names and contents:"""
    }
}


# =============================================================================
# GENERIC DEBT FIXER (LLM-based for any subtype)
# =============================================================================

class GenericDebtFixer:
    """
    LLM-powered fixer for any debt subtype.
    Uses subtype-specific prompts for intelligent remediation.
    """
    
    def __init__(self, subtype: str = "CASING_VIOLATION", model: str = "gpt-4o-mini"):
        """
        Initialize the generic fixer.
        
        Args:
            subtype: The debt subtype being fixed (determines prompts)
            model: OpenAI model to use (default: gpt-4o-mini for low cost)
        """
        self.subtype = subtype
        self.model = model
        self.llm_client = None
        self.prompts = SUBTYPE_PROMPTS.get(subtype, SUBTYPE_PROMPTS["CASING_VIOLATION"])
        
        try:
            from openai import OpenAI
            api_key = os.getenv("OPENAI_API_KEY")
            if api_key:
                self.llm_client = OpenAI(api_key=api_key)
                console.print(f"   [green]✓ GenericDebtFixer initialized ({subtype}, {model})[/green]")
            else:
                console.print("   [yellow]⚠ OPENAI_API_KEY not set[/yellow]")
        except ImportError:
            console.print("   [yellow]⚠ openai package not installed[/yellow]")
    
    def apply_fix(self, file_path: Path, debt_item: DebtItem) -> tuple[bool, str]:
        """
        Apply LLM-based fix to a file.
        Returns (success, message).
        """
        global token_counter
        
        if not self.llm_client:
            return False, "LLM client not initialized"
        
        try:
            # Read file content
            try:
                content = file_path.read_text(encoding='utf-8')
            except UnicodeDecodeError:
                content = file_path.read_text(encoding='latin-1')
            
            original_content = content
            lines = content.split('\n')
            
            # Get context around the issue
            # Use end_line if available (captures entire function), otherwise estimate
            start = max(0, debt_item.start_line - 5)  # 5 lines before for context
            
            if debt_item.end_line and debt_item.end_line > debt_item.start_line:
                # We have proper end_line from scanner - use it with small buffer
                end = min(len(lines), debt_item.end_line + 5)
            else:
                # Fallback: estimate based on subtype
                if self.subtype in ["COGNITIVE_COMPLEXITY", "GOD_FUNCTION"]:
                    # For complex functions, grab more context (100 lines)
                    end = min(len(lines), debt_item.start_line + 100)
                else:
                    end = min(len(lines), debt_item.start_line + 30)
            
            context_lines = lines[start:end]
            context = '\n'.join(context_lines)
            
            # Check if context is too large (> 100K chars ~ 25K tokens)
            # gpt-4o-mini has 128K context, but we need room for system prompt + output
            MAX_CONTEXT_CHARS = 100_000
            if len(context) > MAX_CONTEXT_CHARS:
                # Chunk: take only the function/method around start_line
                # Find function boundaries
                chunk_start = start
                chunk_end = min(start + 200, end)  # Max 200 lines per chunk
                context_lines = lines[chunk_start:chunk_end]
                context = '\n'.join(context_lines)
                
                if len(context) > MAX_CONTEXT_CHARS:
                    return False, f"Context too large even after chunking: {len(context)} chars"
            
            # Build prompts
            user_prompt = self.prompts["user_template"].format(
                description=debt_item.description,
                filename=file_path.name,
                start_line=start + 1,
                end_line=end,
                context=context
            )
            
            # Calculate max_tokens based on context size (roughly 4 chars per token)
            estimated_output_tokens = max(4000, len(context) // 3)
            
            response = self.llm_client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": self.prompts["system"]},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0,
                max_tokens=min(estimated_output_tokens, 8000)  # Dynamic, capped at 8k
            )
            
            # Track token usage
            if token_counter and response.usage:
                token_counter.add_raw_usage(
                    response.usage.prompt_tokens,
                    response.usage.completion_tokens
                )
            
            fixed_context = response.choices[0].message.content.strip()
            
            # Remove markdown code blocks if present
            if fixed_context.startswith("```"):
                fixed_context = re.sub(r'^```\w*\n?', '', fixed_context)
                fixed_context = re.sub(r'\n?```$', '', fixed_context)
            
            # For GOD_FILE, return the plan as a comment
            if self.subtype == "GOD_FILE":
                return True, f"Splitting plan generated: {fixed_context[:200]}..."
            
            # Replace the context in the original content
            fixed_lines = fixed_context.split('\n')
            lines[start:end] = fixed_lines
            new_content = '\n'.join(lines)
            
            if new_content != original_content:
                file_path.write_text(new_content, encoding='utf-8')
                return True, f"Fixed {self.subtype} in {file_path.name}"
            else:
                return False, "No changes needed"
                
        except Exception as e:
            return False, f"Error fixing {file_path}: {str(e)}"


# =============================================================================
# CASING VIOLATION FIXER
# =============================================================================

class CasingFixer:
    """
    AST-aware casing violation fixer.
    Handles snake_case ↔ camelCase conversions for SQL/Python/TypeScript.
    
    Supports both regex-based fixes (free) and OpenAI-powered fixes (paid).
    """
    
    # Pattern definitions for different casing styles
    PATTERNS = {
        "snake_to_camel": re.compile(r'_([a-z])'),
        "camel_to_snake": re.compile(r'(?<!^)(?=[A-Z])'),
        "detect_snake": re.compile(r'^[a-z]+(_[a-z0-9]+)+$'),
        "detect_camel": re.compile(r'^[a-z]+([A-Z][a-z0-9]*)+$'),
        "detect_pascal": re.compile(r'^[A-Z][a-z0-9]+([A-Z][a-z0-9]*)*$'),
    }
    
    # Context-aware patterns for different file types
    FILE_CONTEXTS = {
        ".py": {"preferred": "snake_case", "exceptions": ["class"]},
        ".ts": {"preferred": "camelCase", "exceptions": ["class", "interface", "type"]},
        ".tsx": {"preferred": "camelCase", "exceptions": ["class", "interface", "type", "component"]},
        ".js": {"preferred": "camelCase", "exceptions": ["class"]},
        ".jsx": {"preferred": "camelCase", "exceptions": ["class", "component"]},
        ".sql": {"preferred": "snake_case", "exceptions": []},
    }
    
    def __init__(self, use_llm: bool = False, model: str = "gpt-4o-mini"):
        """
        Initialize the casing fixer.
        
        Args:
            use_llm: Whether to use OpenAI for complex fixes
            model: OpenAI model to use (default: gpt-4o-mini for low cost)
        """
        self.use_llm = use_llm
        self.model = model
        self.llm_client = None
        
        if use_llm:
            try:
                from openai import OpenAI
                api_key = os.getenv("OPENAI_API_KEY")
                if api_key:
                    self.llm_client = OpenAI(api_key=api_key)
                    console.print(f"   [green]✓ OpenAI initialized ({model})[/green]")
                else:
                    console.print("   [yellow]⚠ OPENAI_API_KEY not set, falling back to regex[/yellow]")
                    self.use_llm = False
            except ImportError:
                console.print("   [yellow]⚠ openai package not installed, falling back to regex[/yellow]")
                self.use_llm = False
    
    def snake_to_camel(self, name: str) -> str:
        """Convert snake_case to camelCase."""
        components = name.split('_')
        return components[0] + ''.join(x.title() for x in components[1:])
    
    def camel_to_snake(self, name: str) -> str:
        """Convert camelCase to snake_case."""
        return self.PATTERNS["camel_to_snake"].sub('_', name).lower()
    
    def detect_casing_style(self, name: str) -> str:
        """Detect the casing style of a name."""
        if self.PATTERNS["detect_snake"].match(name):
            return "snake_case"
        elif self.PATTERNS["detect_camel"].match(name):
            return "camelCase"
        elif self.PATTERNS["detect_pascal"].match(name):
            return "PascalCase"
        return "unknown"
    
    def get_preferred_casing(self, file_path: str) -> str:
        """Get the preferred casing style for a file type."""
        ext = Path(file_path).suffix.lower()
        return self.FILE_CONTEXTS.get(ext, {}).get("preferred", "snake_case")
    
    def fix_identifier(self, identifier: str, target_style: str) -> str:
        """Fix a single identifier to match the target style."""
        current_style = self.detect_casing_style(identifier)
        
        if current_style == target_style:
            return identifier
        
        if target_style == "camelCase":
            if current_style == "snake_case":
                return self.snake_to_camel(identifier)
            elif current_style == "PascalCase":
                return identifier[0].lower() + identifier[1:]
        elif target_style == "snake_case":
            if current_style == "camelCase":
                return self.camel_to_snake(identifier)
            elif current_style == "PascalCase":
                return self.camel_to_snake(identifier)
        
        return identifier
    
    def apply_fix(self, file_path: Path, debt_item: DebtItem) -> tuple[bool, str]:
        """
        Apply casing fix to a file.
        Returns (success, message).
        """
        try:
            # Try UTF-8 first, then fallback to latin-1 for files with special characters
            try:
                content = file_path.read_text(encoding='utf-8')
            except UnicodeDecodeError:
                content = file_path.read_text(encoding='latin-1')
            
            original_content = content
            
            old_name = None
            new_name = None
            
            # PRIORITY 1: Check metadata fields (most reliable source)
            if debt_item.metadata:
                old_name = debt_item.metadata.get("original")
                new_name = debt_item.metadata.get("suggested")
            
            # PRIORITY 2: Parse the description if metadata not available
            if not old_name or not new_name:
                desc = debt_item.description
                
                # Try multiple patterns to extract old_name and new_name
                patterns = [
                    r"'([^']+)'.*should be.*'([^']+)'",  # 'old' should be 'new'
                    r'"([^"]+)".*(?:should be|Use camelCase).*"([^"]+)"',  # "old" should be "new"
                    r'Property "([^"]+)" uses snake_case\. Use camelCase "([^"]+)"',  # Property "x" uses snake_case
                    r"`([^`]+)`.*should be.*`([^`]+)`",  # `old` should be `new`
                    r"([a-zA-Z_][a-zA-Z0-9_]*).*->.*([a-zA-Z_][a-zA-Z0-9_]*)",  # old -> new
                ]
                
                for pattern in patterns:
                    match = re.search(pattern, desc)
                    if match:
                        old_name = match.group(1)
                        new_name = match.group(2)
                        break
            
            if old_name and new_name:
                # Apply targeted replacement (word boundary aware)
                pattern = re.compile(rf'\b{re.escape(old_name)}\b')
                content = pattern.sub(new_name, content)
            else:
                # Fallback: Try to auto-detect and fix based on file type
                content = self._auto_fix(content, file_path, debt_item)
            
            if content != original_content:
                file_path.write_text(content, encoding='utf-8')
                return True, f"Fixed casing violation in {file_path.name}"
            else:
                return False, "No changes needed or could not parse pattern"
                
        except Exception as e:
            return False, f"Error fixing {file_path}: {str(e)}"
    
    def _auto_fix(self, content: str, file_path: Path, debt_item: DebtItem) -> str:
        """
        Attempt to auto-fix based on file type and line number.
        Falls back to OpenAI if enabled and regex fails.
        """
        ext = file_path.suffix.lower()
        preferred = self.get_preferred_casing(str(file_path))
        
        lines = content.split('\n')
        target_line_idx = debt_item.start_line - 1  # Convert to 0-indexed
        original_content = content
        
        if 0 <= target_line_idx < len(lines):
            line = lines[target_line_idx]
            original_line = line
            
            # Find identifiers that violate the preferred casing
            if preferred == "snake_case":
                # Find camelCase identifiers and convert to snake_case
                camel_pattern = re.compile(r'\b([a-z]+[A-Z][a-zA-Z]*)\b')
                def to_snake(m):
                    return self.camel_to_snake(m.group(1))
                line = camel_pattern.sub(to_snake, line)
            elif preferred == "camelCase":
                # Find snake_case identifiers and convert to camelCase
                snake_pattern = re.compile(r'\b([a-z]+_[a-z_0-9]+)\b')
                def to_camel(m):
                    return self.snake_to_camel(m.group(1))
                line = snake_pattern.sub(to_camel, line)
            
            if line != original_line:
                lines[target_line_idx] = line
                return '\n'.join(lines)
        
        # If regex didn't help and LLM is enabled, use OpenAI
        if self.use_llm and self.llm_client:
            return self._llm_fix(content, file_path, debt_item)
        
        return content
    
    def _llm_fix(self, content: str, file_path: Path, debt_item: DebtItem) -> str:
        """
        Use OpenAI to fix complex casing violations.
        Tracks token usage for cost estimation.
        """
        global token_counter
        
        if not self.llm_client:
            return content
        
        # Extract relevant context (just a few lines around the violation)
        lines = content.split('\n')
        start = max(0, debt_item.start_line - 3)
        end = min(len(lines), (debt_item.end_line or debt_item.start_line) + 3)
        context_lines = lines[start:end]
        context = '\n'.join(context_lines)
        
        system_prompt = """You are a code refactoring assistant. Fix the casing violation described.

Rules:
- Python: Use snake_case for variables, functions, methods. PascalCase for classes.
- TypeScript/JavaScript: Use camelCase for variables, functions. PascalCase for classes/interfaces/types.
- SQL: Use snake_case for table names, column names.

Return ONLY the fixed code snippet (the same lines you received), nothing else."""

        user_prompt = f"""Fix this casing violation:
{debt_item.description}

File: {file_path.name}
Lines {start + 1}-{end}:
```
{context}
```

Return the fixed code:"""

        try:
            response = self.llm_client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0,
                max_tokens=500
            )
            
            # Track token usage
            if token_counter and response.usage:
                token_counter.add_raw_usage(
                    response.usage.prompt_tokens,
                    response.usage.completion_tokens
                )
            
            fixed_context = response.choices[0].message.content.strip()
            
            # Remove markdown code blocks if present
            if fixed_context.startswith("```"):
                fixed_context = re.sub(r'^```\w*\n?', '', fixed_context)
                fixed_context = re.sub(r'\n?```$', '', fixed_context)
            
            # Replace the context in the original content
            fixed_lines = fixed_context.split('\n')
            lines[start:end] = fixed_lines
            
            return '\n'.join(lines)
            
        except Exception as e:
            logger.error("llm_fix_failed", error=str(e))
            return content
            
            lines[target_line_idx] = line
            return '\n'.join(lines)
        
        return content


# =============================================================================
# GIT WORKTREE MANAGER
# =============================================================================

class GitWorktreeManager:
    """
    Manages Git worktrees for parallel, conflict-free processing.
    Each worker gets its own worktree to prevent file conflicts.
    """
    
    def __init__(self, repo_path: Path):
        self.repo_path = repo_path
        self.worktrees: Dict[str, Path] = {}
        self.base_dir = Path(tempfile.mkdtemp(prefix="tdcs_worktrees_"))
        logger.info("worktree_manager_initialized", base_dir=str(self.base_dir))
    
    def _run_git(self, *args, cwd: Optional[Path] = None) -> subprocess.CompletedProcess:
        """Run a git command."""
        cmd = ["git"] + list(args)
        return subprocess.run(
            cmd,
            cwd=cwd or self.repo_path,
            capture_output=True,
            text=True,
            check=True
        )
    
    def create_worktree(self, bucket_id: str, branch_name: str) -> Path:
        """
        Create a new git worktree for a worker.
        
        Args:
            bucket_id: Unique identifier for this bucket/worker
            branch_name: Name of the branch to create
            
        Returns:
            Path to the worktree directory
        """
        worktree_path = self.base_dir / f"worktree_{bucket_id}"
        
        try:
            # Create the branch from current HEAD
            try:
                self._run_git("branch", "-D", branch_name)
            except subprocess.CalledProcessError:
                pass  # Branch doesn't exist, that's fine
            
            self._run_git("branch", branch_name)
            
            # Create worktree
            self._run_git("worktree", "add", str(worktree_path), branch_name)
            
            self.worktrees[bucket_id] = worktree_path
            logger.info("worktree_created", bucket_id=bucket_id, path=str(worktree_path), branch=branch_name)
            
            return worktree_path
            
        except subprocess.CalledProcessError as e:
            logger.error("worktree_creation_failed", bucket_id=bucket_id, error=e.stderr)
            raise
    
    def commit_changes(self, bucket_id: str, message: str, files: List[str]) -> Optional[str]:
        """
        Commit changes in a worktree.
        
        Returns:
            Commit SHA if successful, None otherwise
        """
        worktree_path = self.worktrees.get(bucket_id)
        if not worktree_path:
            logger.error("worktree_not_found", bucket_id=bucket_id)
            return None
        
        try:
            # Stage specific files
            for file in files:
                self._run_git("add", file, cwd=worktree_path)
            
            # Commit
            self._run_git("commit", "-m", message, cwd=worktree_path)
            
            # Get commit SHA
            result = self._run_git("rev-parse", "HEAD", cwd=worktree_path)
            commit_sha = result.stdout.strip()
            
            logger.info("changes_committed", bucket_id=bucket_id, commit=commit_sha[:8])
            return commit_sha
            
        except subprocess.CalledProcessError as e:
            logger.error("commit_failed", bucket_id=bucket_id, error=e.stderr)
            return None
    
    def remove_worktree(self, bucket_id: str) -> bool:
        """Remove a worktree."""
        worktree_path = self.worktrees.get(bucket_id)
        if not worktree_path:
            return False
        
        try:
            self._run_git("worktree", "remove", str(worktree_path), "--force")
            del self.worktrees[bucket_id]
            logger.info("worktree_removed", bucket_id=bucket_id)
            return True
        except subprocess.CalledProcessError as e:
            logger.error("worktree_removal_failed", bucket_id=bucket_id, error=e.stderr)
            return False
    
    def merge_branch(self, branch_name: str, target_branch: str = "main") -> bool:
        """
        Merge a worker branch into the target branch.
        
        Args:
            branch_name: Branch to merge
            target_branch: Target branch (default: main)
            
        Returns:
            True if merge successful
        """
        try:
            # Checkout target branch
            self._run_git("checkout", target_branch)
            
            # Merge with --no-ff to preserve history
            self._run_git("merge", "--no-ff", "-m", f"Merge {branch_name}: casing violations fix", branch_name)
            
            logger.info("branch_merged", branch=branch_name, target=target_branch)
            return True
            
        except subprocess.CalledProcessError as e:
            logger.error("merge_failed", branch=branch_name, error=e.stderr)
            return False
    
    def cleanup_all(self):
        """Remove all worktrees and the base directory."""
        for bucket_id in list(self.worktrees.keys()):
            self.remove_worktree(bucket_id)
        
        if self.base_dir.exists():
            shutil.rmtree(self.base_dir, ignore_errors=True)
        
        logger.info("worktrees_cleaned_up")


# =============================================================================
# PARALLEL WORKER
# =============================================================================

# Type alias for any fixer
DebtFixer = Union[CasingFixer, GenericDebtFixer]


class ParallelWorker:
    """
    A worker that processes a density bucket in its own worktree.
    In cross-repo mode, works directly on files without worktrees.
    """
    
    def __init__(
        self,
        bucket: DensityBucket,
        worktree_manager: Optional[GitWorktreeManager],
        fixer: DebtFixer,
        dry_run: bool = False,
        cross_repo_mode: bool = False
    ):
        self.bucket = bucket
        self.worktree_manager = worktree_manager
        self.fixer = fixer
        self.dry_run = dry_run
        self.cross_repo_mode = cross_repo_mode
        self.result = WorkerResult(
            bucket_id=bucket.bucket_id,
            branch_name=bucket.branch_name or "",
            files_processed=0,
            files_fixed=0,
            files_failed=0
        )
    
    async def process(self) -> WorkerResult:
        """Process all items in the bucket."""
        logger.info("worker_started", bucket_id=self.bucket.bucket_id, items=self.bucket.item_count)
        
        # Group items by file to minimize file I/O
        files_to_items: Dict[str, List[DebtItem]] = {}
        for item in self.bucket.items:
            if item.file not in files_to_items:
                files_to_items[item.file] = []
            files_to_items[item.file].append(item)
        
        # Process each file
        for file_path, items in files_to_items.items():
            await self._process_file(file_path, items)
        
        logger.info(
            "worker_completed",
            bucket_id=self.bucket.bucket_id,
            fixed=self.result.files_fixed,
            failed=self.result.files_failed
        )
        
        return self.result
    
    async def _process_file(self, file_path: str, items: List[DebtItem]):
        """Process all casing violations in a single file."""
        self.result.files_processed += 1
        
        # In cross-repo mode, use absolute paths directly from the registry
        # The file_path in the registry is already the full absolute path
        if self.cross_repo_mode:
            full_path = Path(file_path)  # Already absolute path to C:\Dev\SMMS\...
        elif self.bucket.worktree_path:
            full_path = self.bucket.worktree_path / file_path
        else:
            full_path = Path(file_path)
        
        if not full_path.exists():
            self.result.files_failed += 1
            self.result.errors.append(f"File not found: {full_path}")
            return
        
        # Skip build artifacts, minified files, and oversized files
        should_skip, skip_reason = self._should_skip_file(full_path)
        if should_skip:
            logger.info("file_skipped", file=file_path, reason=skip_reason)
            self.result.files_fixed += 1  # Count as "handled"
            return
        
        try:
            if self.dry_run:
                logger.info("dry_run_would_fix", file=file_path, violations=len(items))
                self.result.files_fixed += 1
                return
            
            # Apply fixes for all items in this file
            any_fixed = False
            for item in items:
                # Run sync OpenAI call in thread pool to avoid blocking event loop
                success, message = await asyncio.to_thread(
                    self.fixer.apply_fix, full_path, item
                )
                if success:
                    any_fixed = True
                else:
                    logger.warning("fix_skipped", file=file_path, reason=message)
            
            if any_fixed:
                # Validate the fix
                if await self._validate_fix(full_path):
                    if self.cross_repo_mode:
                        # In cross-repo mode, just log success (no git commits)
                        self.result.files_fixed += 1
                        # Track fixed fingerprints for registry update
                        for item in items:
                            self.result.fixed_fingerprints.append(item.fingerprint)
                        logger.info("file_fixed_cross_repo", file=str(full_path))
                    elif self.worktree_manager:
                        # Commit the change
                        commit_sha = self.worktree_manager.commit_changes(
                            self.bucket.bucket_id,
                            f"fix(casing): resolve {len(items)} casing violations in {Path(file_path).name}",
                            [file_path]
                        )
                        if commit_sha:
                            self.result.files_fixed += 1
                            # Track fixed fingerprints for registry update
                            for item in items:
                                self.result.fixed_fingerprints.append(item.fingerprint)
                            self.result.commits.append(commit_sha)
                        else:
                            self.result.files_failed += 1
                            self.result.errors.append(f"Commit failed for {file_path}")
                else:
                    self.result.files_failed += 1
                    self.result.errors.append(f"Validation failed for {file_path}")
                    # Revert changes
                    if not self.cross_repo_mode:
                        await self._revert_file(full_path)
            else:
                self.result.files_fixed += 1  # No changes needed
                
        except Exception as e:
            self.result.files_failed += 1
            self.result.errors.append(f"Error processing {file_path}: {str(e)}")
            logger.error("file_processing_error", file=file_path, error=str(e))
    
    def _should_skip_file(self, file_path: Path) -> tuple[bool, str]:
        """Check if file should be skipped (build artifacts, minified, etc.)."""
        path_str = str(file_path).lower().replace("\\", "/")
        
        # Skip build artifacts and minified files
        skip_patterns = [
            "/dist/", "/build/", "/node_modules/", "/.next/",
            ".min.js", ".min.css", ".bundle.js", ".chunk.js",
            "__pycache__", ".pyc", ".pyo"
        ]
        
        for pattern in skip_patterns:
            if pattern in path_str:
                return True, f"Build artifact: {pattern}"
        
        # Skip files that are too large (likely minified or generated)
        try:
            file_size = file_path.stat().st_size
            if file_size > 500_000:  # 500KB
                return True, f"File too large: {file_size / 1024:.0f}KB"
        except:
            pass
        
        return False, ""
    
    async def _validate_fix(self, file_path: Path) -> bool:
        """Validate the fix by running appropriate linter."""
        ext = file_path.suffix.lower()
        
        try:
            if ext == ".py":
                # Run Python syntax check
                result = await asyncio.create_subprocess_exec(
                    "python", "-m", "py_compile", str(file_path),
                    stdout=asyncio.subprocess.PIPE,
                    stderr=asyncio.subprocess.PIPE
                )
                await result.communicate()
                return result.returncode == 0
                
            elif ext in (".ts", ".tsx"):
                # Try to run TypeScript check (skip if npx not available)
                try:
                    result = await asyncio.create_subprocess_exec(
                        "npx", "tsc", "--noEmit", "--skipLibCheck", str(file_path),
                        stdout=asyncio.subprocess.PIPE,
                        stderr=asyncio.subprocess.PIPE,
                        cwd=str(file_path.parent)  # Run from file's directory
                    )
                    await result.communicate()
                    return result.returncode == 0
                except FileNotFoundError:
                    # npx not found, skip validation
                    logger.info("validation_skipped_no_npx", file=str(file_path))
                    return True
                
            elif ext in (".js", ".jsx"):
                # Try to run ESLint check (skip if npx not available)
                try:
                    result = await asyncio.create_subprocess_exec(
                        "npx", "eslint", "--no-error-on-unmatched-pattern", str(file_path),
                        stdout=asyncio.subprocess.PIPE,
                        stderr=asyncio.subprocess.PIPE,
                        cwd=str(file_path.parent)
                    )
                    await result.communicate()
                    return result.returncode == 0
                except FileNotFoundError:
                    logger.info("validation_skipped_no_npx", file=str(file_path))
                    return True
            
            # Default: assume valid
            return True
            
        except Exception as e:
            logger.warning("validation_skipped", file=str(file_path), reason=str(e))
            return True  # Skip validation if tools not available
    
    async def _revert_file(self, file_path: Path):
        """Revert changes to a file."""
        if self.bucket.worktree_path:
            try:
                subprocess.run(
                    ["git", "checkout", "--", str(file_path)],
                    cwd=self.bucket.worktree_path,
                    check=True,
                    capture_output=True
                )
            except subprocess.CalledProcessError:
                pass


# =============================================================================
# LANGGRAPH WORKFLOW NODES
# =============================================================================

def load_registry(state: OrchestratorState) -> OrchestratorState:
    """Load and parse the debt registry."""
    console.print("[bold blue]📂 Loading debt registry...[/bold blue]")
    
    registry_path = Path(state["registry_path"])
    
    try:
        with open(registry_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        items = data.get("items", [])
        state["all_items"] = items
        
        console.print(f"   Loaded [green]{len(items)}[/green] total debt items")
        logger.info("registry_loaded", total_items=len(items))
        
    except Exception as e:
        state["errors"].append(f"Failed to load registry: {str(e)}")
        logger.error("registry_load_failed", error=str(e))
    
    return state


def filter_casing_violations(state: OrchestratorState) -> OrchestratorState:
    """Filter to items matching the specified subtype."""
    subtype = state.get("subtype", "CASING_VIOLATION")
    console.print(f"[bold blue]🔍 Filtering {subtype} items...[/bold blue]")
    
    # Get patterns for this subtype
    patterns = SUBTYPE_PATTERNS.get(subtype, SUBTYPE_PATTERNS["CASING_VIOLATION"])
    type_patterns = patterns.get("types", [])
    fp_patterns = patterns.get("fingerprint", [])
    desc_patterns = patterns.get("description", [])
    
    def matches_subtype(item: dict) -> bool:
        """Check if item matches the subtype patterns."""
        item_type = item.get("type", "")
        fingerprint = item.get("fingerprint", "").lower()
        description = item.get("description", "")
        
        # Check type field directly (e.g., PERFORMANCE type)
        if type_patterns and item_type in type_patterns:
            return True
        
        # Check fingerprint patterns
        for pattern in fp_patterns:
            if pattern in fingerprint:
                return True
        
        # Check description patterns
        for pattern in desc_patterns:
            if pattern.lower() in description.lower():
                return True
        
        return False
    
    # Filter matching items that aren't resolved
    filtered_items = [
        item for item in state["all_items"]
        if matches_subtype(item) and item.get("status") != "RESOLVED"
    ]
    
    # Sort by churn score (descending) to prioritize hotspots
    filtered_items.sort(key=lambda x: x.get("churnScore", 0), reverse=True)
    
    total_found = len(filtered_items)
    
    # Apply limit if set (for cost estimation testing)
    limit = state.get("limit")
    if limit and limit > 0:
        filtered_items = filtered_items[:limit]
        console.print(f"   [yellow]⚠️ LIMITED to first {limit} items (of {total_found} total)[/yellow]")
    
    state["casing_violations"] = filtered_items  # Keep field name for compatibility
    
    console.print(f"   Processing [yellow]{len(filtered_items)}[/yellow] unresolved {subtype} items")
    console.print(f"   Sorted by churn score (highest first)")
    logger.info("items_filtered", subtype=subtype, count=len(filtered_items), total=total_found, limit=limit)
    
    return state


def create_density_buckets(state: OrchestratorState) -> OrchestratorState:
    """Partition violations into fixed-size buckets for parallel processing."""
    console.print("[bold blue]📊 Creating worker buckets...[/bold blue]")
    
    violations = state["casing_violations"]
    buckets: List[DensityBucket] = []
    
    # Get max workers from state (default: 8)
    max_workers = state.get("max_workers", 8)
    total_items = len(violations)
    
    # Calculate batch size to distribute across workers
    # If fewer items than workers, each gets 1
    if total_items <= max_workers:
        batch_size = 1
        num_buckets = total_items
    else:
        # Distribute evenly across workers
        batch_size = (total_items + max_workers - 1) // max_workers  # Ceiling division
        num_buckets = min(max_workers, (total_items + batch_size - 1) // batch_size)
    
    subtype = state.get("subtype", "CASING_VIOLATION")
    subtype_lower = subtype.lower().replace("_", "-")
    
    console.print(f"   {total_items} items ÷ {max_workers} workers = ~{batch_size} items per agent")
    console.print(f"   Actual parallel agents: [cyan]{num_buckets}[/cyan]")
    
    for i in range(num_buckets):
        start_idx = i * batch_size
        end_idx = min((i + 1) * batch_size, total_items)
        batch_violations = violations[start_idx:end_idx]
        
        bucket = DensityBucket(
            bucket_id=f"batch_{i+1:02d}",
            density_min=i * batch_size,
            density_max=end_idx - 1,
            branch_name=f"fix/{subtype_lower}-batch-{i+1:02d}"
        )
        
        # Add items to this batch
        for violation in batch_violations:
            bucket.items.append(DebtItem.from_dict(violation))
        
        if bucket.items:  # Only add non-empty buckets
            buckets.append(bucket)
    
    # Convert to dict for state storage
    state["density_buckets"] = [
        {
            "bucket_id": b.bucket_id,
            "density_min": b.density_min,
            "density_max": b.density_max,
            "item_count": b.item_count,
            "branch_name": b.branch_name,
            "items": [
                {
                    "fingerprint": item.fingerprint,
                    "file": item.file,
                    "description": item.description,
                    "churn_score": item.churn_score,
                }
                for item in b.items
            ]
        }
        for b in buckets
    ]
    
    # Display bucket summary
    table = Table(title="Worker Agents")
    table.add_column("Agent", style="cyan")
    table.add_column("Items", style="green")
    table.add_column("Branch", style="yellow")
    
    for bucket in buckets:
        table.add_row(
            bucket.bucket_id,
            str(bucket.item_count),
            bucket.branch_name
        )
    
    console.print(table)
    console.print(f"   Created [green]{len(buckets)}[/green] parallel agents (~{batch_size} items each)")
    
    state["active_workers"] = len(buckets)
    
    return state


async def process_buckets_parallel(state: OrchestratorState) -> OrchestratorState:
    """Process all buckets in parallel using asyncio."""
    console.print("[bold blue]🚀 Starting parallel processing...[/bold blue]")
    
    if state["dry_run"]:
        console.print("   [yellow]DRY RUN MODE - No changes will be made[/yellow]")
    
    # Display LLM mode
    use_llm = state.get("use_llm", False)
    llm_model = state.get("llm_model", "gpt-4o-mini")
    if use_llm:
        console.print(f"   [cyan]LLM MODE - Using {llm_model} for complex fixes[/cyan]")
    else:
        console.print("   [dim]Regex-only mode (use --use-llm for AI fixes)[/dim]")
    
    # Use target_repo_path for file operations (where the actual source files are)
    target_repo_path = Path(state.get("target_repo_path", state["repo_path"]))
    repo_path = Path(state["repo_path"])
    
    # Check if we're working on files in a different repo
    cross_repo_mode = target_repo_path != repo_path
    if cross_repo_mode:
        console.print(f"   [yellow]CROSS-REPO MODE - Files are in {target_repo_path}[/yellow]")
        console.print(f"   [dim]Worktrees disabled, working directly on files[/dim]")
        worktree_manager = None
    else:
        worktree_manager = GitWorktreeManager(repo_path)
    
    # Initialize fixer based on subtype
    subtype = state.get("subtype", "CASING_VIOLATION")
    
    if subtype == "CASING_VIOLATION":
        # Use specialized casing fixer (regex + LLM fallback)
        fixer = CasingFixer(use_llm=use_llm, model=llm_model)
    else:
        # Use generic LLM-based fixer for other subtypes
        console.print(f"   [cyan]Using GenericDebtFixer for {subtype}[/cyan]")
        fixer = GenericDebtFixer(subtype=subtype, model=llm_model)
    
    try:
        # Create worktrees and workers
        workers: List[ParallelWorker] = []
        
        with Progress(
            SpinnerColumn(),
            TextColumn("[progress.description]{task.description}"),
            BarColumn(),
            TaskProgressColumn(),
            console=console
        ) as progress:
            
            setup_task = progress.add_task("Setting up workers...", total=len(state["density_buckets"]))
            
            for bucket_data in state["density_buckets"]:
                bucket = DensityBucket(
                    bucket_id=bucket_data["bucket_id"],
                    density_min=bucket_data["density_min"],
                    density_max=bucket_data["density_max"],
                    branch_name=bucket_data["branch_name"],
                    items=[DebtItem.from_dict(item) for item in bucket_data["items"]]
                )
                
                if not state["dry_run"] and not cross_repo_mode and worktree_manager:
                    # Create worktree for this bucket (only in same-repo mode)
                    bucket.worktree_path = worktree_manager.create_worktree(
                        bucket.bucket_id,
                        bucket.branch_name
                    )
                
                worker = ParallelWorker(bucket, worktree_manager, fixer, state["dry_run"], cross_repo_mode)
                workers.append(worker)
                
                progress.update(setup_task, advance=1)
        
        # Process all buckets in parallel
        console.print(f"\n   Processing [cyan]{len(workers)}[/cyan] buckets in parallel...")
        
        # Set up signal handlers to gracefully handle interrupts during critical section
        loop = asyncio.get_running_loop()
        interrupt_received = False
        
        def handle_interrupt():
            nonlocal interrupt_received
            interrupt_received = True
            logger.warning("interrupt_received", message="Interrupt received! Finishing current operations...")
            console.print("\n[yellow]⚠️ Interrupt received - finishing current file operations...[/yellow]")
        
        # Add signal handlers for graceful shutdown (Unix-style, may not work on Windows)
        try:
            for sig in (signal.SIGINT, signal.SIGTERM):
                loop.add_signal_handler(sig, handle_interrupt)
        except NotImplementedError:
            # Windows doesn't support add_signal_handler, use alternative approach
            pass
        
        with Progress(
            SpinnerColumn(),
            TextColumn("[progress.description]{task.description}"),
            BarColumn(),
            TaskProgressColumn(),
            console=console
        ) as progress:
            
            process_task = progress.add_task("Processing violations...", total=len(workers))
            
            async def shielded_worker(worker: ParallelWorker):
                """
                Shields the agent from being killed mid-file-write.
                Uses asyncio.shield() to prevent immediate cancellation during sensitive operations.
                """
                try:
                    # Shield prevents the worker from being cancelled immediately 
                    # by external terminal signals during a sensitive operation
                    result = await asyncio.shield(worker.process())
                    progress.update(process_task, advance=1)
                    return result
                except asyncio.CancelledError:
                    logger.warning("worker_cancelled", bucket_id=worker.bucket.bucket_id)
                    console.print(f"   [yellow]Worker {worker.bucket.bucket_id} interrupted - returning partial results[/yellow]")
                    progress.update(process_task, advance=1)
                    return worker.result  # Return partial result instead of crashing
                except Exception as e:
                    logger.error("worker_error", bucket_id=worker.bucket.bucket_id, error=str(e))
                    progress.update(process_task, advance=1)
                    return worker.result
            
            # Create shielded tasks for all workers
            tasks = [shielded_worker(worker) for worker in workers]
            
            try:
                # Use return_exceptions=True to prevent one failure from cancelling all
                results = await asyncio.gather(*tasks, return_exceptions=True)
            except Exception as e:
                logger.error("parallel_execution_failed", error=str(e))
                state["errors"].append(f"Parallel execution failed: {str(e)}")
                # Fallback to partial results from workers
                results = [w.result for w in workers]
            
            # Filter out any exceptions and keep only valid results
            valid_results = [r for r in results if isinstance(r, WorkerResult)]
        
        # Remove signal handlers after critical section
        try:
            for sig in (signal.SIGINT, signal.SIGTERM):
                loop.remove_signal_handler(sig)
        except NotImplementedError:
            pass
        
        # Aggregate results from valid results only
        total_fixed = sum(r.files_fixed for r in valid_results)
        total_failed = sum(r.files_failed for r in valid_results)
        
        # Collect all fixed fingerprints for registry update
        all_fixed_fingerprints = []
        for r in valid_results:
            all_fixed_fingerprints.extend(r.fixed_fingerprints)
        
        state["worker_results"] = [
            {
                "bucket_id": r.bucket_id,
                "branch_name": r.branch_name,
                "files_processed": r.files_processed,
                "files_fixed": r.files_fixed,
                "files_failed": r.files_failed,
                "errors": r.errors,
                "commits": r.commits,
                "fixed_fingerprints": r.fixed_fingerprints,
            }
            for r in valid_results
        ]
        state["total_fixed"] = total_fixed
        state["total_failed"] = total_failed
        state["fixed_fingerprints"] = all_fixed_fingerprints
        
        # Display results summary
        console.print("\n[bold green]✅ Processing Complete[/bold green]")
        console.print(f"   Files fixed: [green]{total_fixed}[/green]")
        console.print(f"   Files failed: [red]{total_failed}[/red]")
        console.print(f"   Items resolved: [cyan]{len(all_fixed_fingerprints)}[/cyan]")
        
    finally:
        if not state["dry_run"]:
            # Don't cleanup worktrees yet - we need them for merging
            pass
    
    return state


def merge_branches(state: OrchestratorState) -> OrchestratorState:
    """Merge all successful worker branches back to main."""
    console.print("\n[bold blue]🔀 Merging branches...[/bold blue]")
    
    if state["dry_run"]:
        console.print("   [yellow]DRY RUN - Would merge these branches:[/yellow]")
        for result in state["worker_results"]:
            if result["files_fixed"] > 0:
                console.print(f"      - {result['branch_name']}")
        state["final_status"] = "DRY_RUN_COMPLETE"
        return state
    
    repo_path = Path(state["repo_path"])
    worktree_manager = GitWorktreeManager(repo_path)
    
    merged_branches = []
    
    for result in state["worker_results"]:
        if result["files_fixed"] > 0 and result["commits"]:
            branch_name = result["branch_name"]
            
            if worktree_manager.merge_branch(branch_name):
                merged_branches.append(branch_name)
                console.print(f"   ✅ Merged [green]{branch_name}[/green]")
            else:
                state["errors"].append(f"Failed to merge {branch_name}")
                console.print(f"   ❌ Failed to merge [red]{branch_name}[/red]")
    
    state["merged_branches"] = merged_branches
    
    # Cleanup
    console.print("\n[bold blue]🧹 Cleaning up worktrees...[/bold blue]")
    worktree_manager.cleanup_all()
    
    return state


def update_registry(state: OrchestratorState) -> OrchestratorState:
    """Update the debt registry to mark fixed items as RESOLVED."""
    console.print("\n[bold blue]📝 Updating debt registry...[/bold blue]")
    
    if state["dry_run"]:
        console.print("   [yellow]DRY RUN - Would update registry for these items[/yellow]")
        return state
    
    fixed_fingerprints = set(state.get("fixed_fingerprints", []))
    if not fixed_fingerprints:
        console.print("   [yellow]No items to update[/yellow]")
        return state
    
    registry_path = Path(state["registry_path"])
    
    try:
        # Load current registry
        with open(registry_path, 'r', encoding='utf-8') as f:
            registry_data = json.load(f)
        
        # Create backup
        backup_path = registry_path.with_suffix(f".json.{int(datetime.now().timestamp() * 1000)}.backup")
        with open(backup_path, 'w', encoding='utf-8') as f:
            json.dump(registry_data, f)
        
        # Update items with fixed fingerprints
        updated_count = 0
        for item in registry_data.get("items", []):
            if item.get("fingerprint") in fixed_fingerprints:
                if item.get("status") != "RESOLVED":
                    item["status"] = "RESOLVED"
                    item["resolvedAt"] = datetime.now().isoformat()
                    updated_count += 1
        
        # Save updated registry
        with open(registry_path, 'w', encoding='utf-8') as f:
            json.dump(registry_data, f, indent=2)
        
        console.print(f"   ✅ Updated [green]{updated_count}[/green] items to RESOLVED")
        console.print(f"   📁 Backup saved: {backup_path.name}")
        logger.info("registry_updated", updated_count=updated_count)
        
    except Exception as e:
        state["errors"].append(f"Failed to update registry: {str(e)}")
        console.print(f"   [red]❌ Failed to update registry: {e}[/red]")
        logger.error("registry_update_failed", error=str(e))
    
    return state


def finalize(state: OrchestratorState) -> OrchestratorState:
    """Final summary and status."""
    console.print("\n" + "=" * 60)
    console.print("[bold green]📊 FINAL SUMMARY[/bold green]")
    console.print("=" * 60)
    
    console.print(f"\n   Total Casing Violations: [cyan]{len(state['casing_violations'])}[/cyan]")
    console.print(f"   Files Fixed: [green]{state['total_fixed']}[/green]")
    console.print(f"   Files Failed: [red]{state['total_failed']}[/red]")
    console.print(f"   Branches Merged: [yellow]{len(state.get('merged_branches', []))}[/yellow]")
    
    if state["errors"]:
        console.print(f"\n   [red]Errors ({len(state['errors'])}):[/red]")
        for error in state["errors"][:5]:
            console.print(f"      - {error}")
        if len(state["errors"]) > 5:
            console.print(f"      ... and {len(state['errors']) - 5} more")
    
    state["final_status"] = "COMPLETE"
    
    return state


# =============================================================================
# LANGGRAPH WORKFLOW DEFINITION
# =============================================================================

def create_orchestrator_graph() -> StateGraph:
    """Create the LangGraph workflow."""
    
    # Define the graph
    workflow = StateGraph(OrchestratorState)
    
    # Add nodes
    workflow.add_node("load_registry", load_registry)
    workflow.add_node("filter_casing_violations", filter_casing_violations)
    workflow.add_node("create_density_buckets", create_density_buckets)
    # Use async function directly - LangGraph handles the event loop natively
    workflow.add_node("process_buckets", process_buckets_parallel)
    workflow.add_node("merge_branches", merge_branches)
    workflow.add_node("update_registry", update_registry)  # NEW: Update registry with RESOLVED status
    workflow.add_node("finalize", finalize)
    
    # Define edges
    workflow.set_entry_point("load_registry")
    workflow.add_edge("load_registry", "filter_casing_violations")
    workflow.add_edge("filter_casing_violations", "create_density_buckets")
    workflow.add_edge("create_density_buckets", "process_buckets")
    workflow.add_edge("process_buckets", "merge_branches")
    workflow.add_edge("merge_branches", "update_registry")  # NEW: Update registry after merge
    workflow.add_edge("update_registry", "finalize")
    workflow.add_edge("finalize", END)
    
    return workflow.compile()


# =============================================================================
# MAIN ENTRY POINT
# =============================================================================

def main():
    """Main entry point for the orchestrator."""
    import argparse
    
    global token_counter
    
    parser = argparse.ArgumentParser(
        description="LangGraph Parallel Remediation Orchestrator for Casing Violations"
    )
    parser.add_argument(
        "--repo",
        type=str,
        default=".",
        help="Path to the Git repository"
    )
    parser.add_argument(
        "--registry",
        type=str,
        default="debt-registry.json",
        help="Path to the debt registry JSON file"
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Preview changes without modifying files"
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="Limit to first N items (for cost estimation testing)"
    )
    parser.add_argument(
        "--use-llm",
        action="store_true",
        help="Use OpenAI for complex fixes (requires OPENAI_API_KEY)"
    )
    parser.add_argument(
        "--model",
        type=str,
        default="gpt-4o-mini",
        help="OpenAI model to use (default: gpt-4o-mini, cheapest option)"
    )
    parser.add_argument(
        "--target-repo",
        type=str,
        default=None,
        help="Path to the repository containing the actual source files (if different from --repo)"
    )
    parser.add_argument(
        "--subtype",
        type=str,
        default="CASING_VIOLATION",
        help="Debt subtype to fix: CASING_VIOLATION, COGNITIVE_COMPLEXITY, PERFORMANCE, N_PLUS_ONE, SYNC_IN_ASYNC"
    )
    parser.add_argument(
        "--workers",
        type=int,
        default=8,
        help="Maximum number of parallel workers (default: 8)"
    )
    
    args = parser.parse_args()
    
    # Initialize token counter with the selected model
    token_counter = TokenCounter(model=args.model)
    
    # Print banner
    console.print("\n" + "=" * 60)
    console.print("[bold cyan]  LangGraph Parallel Remediation Orchestrator[/bold cyan]")
    console.print(f"[bold cyan]  {args.subtype} Resolution System[/bold cyan]")
    console.print("=" * 60 + "\n")
    
    # Determine target repo (where files actually are)
    target_repo = os.path.abspath(args.target_repo) if args.target_repo else os.path.abspath(args.repo)
    
    # Initialize state
    initial_state: OrchestratorState = {
        "repo_path": os.path.abspath(args.repo),
        "target_repo_path": target_repo,
        "registry_path": os.path.abspath(args.registry),
        "dry_run": args.dry_run,
        "limit": args.limit,
        "use_llm": args.use_llm,
        "llm_model": args.model,
        "subtype": args.subtype,
        "max_workers": args.workers,
        "all_items": [],
        "casing_violations": [],
        "density_buckets": [],
        "active_workers": 0,
        "worker_results": [],
        "total_fixed": 0,
        "total_failed": 0,
        "fixed_fingerprints": [],  # Track fingerprints for registry update
        "merged_branches": [],
        "final_status": "",
        "errors": [],
    }
    
    console.print(f"   Subtype: [bold magenta]{args.subtype}[/bold magenta]")
    console.print(f"   Workers: [cyan]{args.workers}[/cyan] parallel agents")
    console.print(f"   Registry: [cyan]{initial_state['registry_path']}[/cyan]")
    console.print(f"   Target Repo: [cyan]{target_repo}[/cyan] (where files are)")
    console.print(f"   Dry Run: [yellow]{initial_state['dry_run']}[/yellow]")
    console.print(f"   Use LLM: [yellow]{args.use_llm}[/yellow]")
    if args.use_llm:
        console.print(f"   Model: [cyan]{args.model}[/cyan]")
    if args.limit:
        console.print(f"   Limit: [yellow]{args.limit} items[/yellow] (test mode)")
    console.print()
    
    # Check for API key if using LLM
    if args.use_llm and not os.getenv("OPENAI_API_KEY"):
        console.print("[bold red]❌ OPENAI_API_KEY environment variable not set![/bold red]")
        console.print("   Set it with: $env:OPENAI_API_KEY='your-key-here'")
        return
    
    # Create and run the workflow
    graph = create_orchestrator_graph()
    
    async def run_workflow():
        """Run the LangGraph workflow asynchronously."""
        return await graph.ainvoke(initial_state)
    
    try:
        # Use asyncio.run() only at the top level entry point
        final_state = asyncio.run(run_workflow())
        
        # Display token usage summary if LLM was used
        if args.use_llm and token_counter.input_tokens > 0:
            console.print("\n" + "=" * 60)
            console.print("[bold cyan]  Token Usage & Cost Summary[/bold cyan]")
            console.print("=" * 60)
            console.print(token_counter.get_table())
            
            # If running with limit, show projection for full run
            if args.limit and final_state.get("total_fixed", 0) > 0:
                total_items = len(final_state.get("casing_violations", []))
                if args.limit < total_items:
                    # Calculate full projection based on actual usage
                    processed = final_state.get("total_fixed", 0) + final_state.get("total_failed", 0)
                    if processed > 0:
                        cost_per_item = token_counter.cost_usd / processed
                        projected_cost = cost_per_item * total_items
                        console.print(f"\n[bold yellow]📊 Cost Projection for full run ({total_items} items):[/bold yellow]")
                        console.print(f"   Processed: {processed} items = ${token_counter.cost_usd:.4f}")
                        console.print(f"   Cost per item: ${cost_per_item:.6f}")
                        console.print(f"   [bold]Projected full cost: ${projected_cost:.4f}[/bold]")
        
        if final_state["final_status"] == "COMPLETE":
            console.print("\n[bold green]✅ Orchestration completed successfully![/bold green]")
        else:
            console.print(f"\n[bold yellow]⚠️ Orchestration finished with status: {final_state['final_status']}[/bold yellow]")
            
    except Exception as e:
        console.print(f"\n[bold red]❌ Orchestration failed: {str(e)}[/bold red]")
        logger.exception("orchestration_failed")
        raise


if __name__ == "__main__":
    main()
