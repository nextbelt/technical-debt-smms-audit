#!/usr/bin/env python3
"""
Simple Sequential Remediation Runner
=====================================

A simplified, robust alternative to the LangGraph orchestrator.
Avoids asyncio complexity by processing items sequentially.

Why this exists:
- LangGraph + asyncio.run() creates nested event loop conflicts
- Python 3.13/3.14's asyncio runner has signal handling issues
- Synchronous OpenAI calls inside async context cause problems

This script processes items one by one, which is slower but reliable.
For parallelism, run multiple instances with different --offset values.

Usage:
    python simple_runner.py --subtype COGNITIVE_COMPLEXITY --limit 50
    python simple_runner.py --subtype PERFORMANCE --limit 100 --execute
    
    # Parallel batches (run in separate terminals):
    python simple_runner.py --subtype COGNITIVE_COMPLEXITY --offset 0 --limit 100
    python simple_runner.py --subtype COGNITIVE_COMPLEXITY --offset 100 --limit 100
"""

import json
import os
import re
import sys
import time
import signal
from pathlib import Path
from dataclasses import dataclass
from typing import Optional, List, Dict, Any

# Ignore SIGINT during processing to prevent interrupts
signal.signal(signal.SIGINT, signal.SIG_IGN)

# Add parent paths
sys.path.insert(0, str(Path(__file__).parent.parent.parent.parent))

try:
    from openai import OpenAI
    HAS_OPENAI = True
except ImportError:
    HAS_OPENAI = False
    print("Warning: openai package not installed")


@dataclass
class DebtItem:
    """A single debt item from the registry."""
    fingerprint: str
    type: str
    subtype: str
    severity: str
    file: str
    start_line: int
    end_line: Optional[int]
    description: str
    status: str
    churn_score: int = 0
    metadata: Optional[Dict] = None


@dataclass
class TokenUsage:
    """Track token usage for cost estimation."""
    input_tokens: int = 0
    output_tokens: int = 0
    api_calls: int = 0
    
    def add(self, input_tokens: int, output_tokens: int):
        self.input_tokens += input_tokens
        self.output_tokens += output_tokens
        self.api_calls += 1
    
    def cost(self, model: str = "gpt-4o-mini") -> float:
        """Estimate cost based on model pricing."""
        prices = {
            "gpt-4o-mini": {"input": 0.00015, "output": 0.0006},  # per 1K tokens
            "gpt-4o": {"input": 0.005, "output": 0.015},
            "gpt-4-turbo": {"input": 0.01, "output": 0.03},
        }
        p = prices.get(model, prices["gpt-4o-mini"])
        return (self.input_tokens * p["input"] + self.output_tokens * p["output"]) / 1000


# Prompts for different debt subtypes
PROMPTS = {
    "COGNITIVE_COMPLEXITY": {
        "system": """You are an expert code refactorer. Your task is to reduce cognitive complexity
while maintaining exact behavioral parity. 

Rules:
1. Extract complex conditions into well-named helper functions
2. Use early returns to reduce nesting
3. Replace nested ternaries with if/else blocks  
4. Extract loop bodies into separate functions if complex
5. Preserve ALL existing behavior - no functional changes
6. Keep the same function signature
7. Return ONLY the refactored code, no explanations""",
        "user_template": """Refactor this code to reduce cognitive complexity.

Issue: {description}
File: {filename}
Lines {start_line}-{end_line}

```
{context}
```

Return ONLY the refactored code, no markdown fences or explanations."""
    },
    "PERFORMANCE": {
        "system": """You are an expert performance optimizer. Your task is to improve code performance
while maintaining exact behavioral parity.

Rules:
1. Replace inefficient loops with bulk operations
2. Use set/dict lookups instead of list searches
3. Avoid redundant calculations in loops
4. Use generators for large sequences
5. Preserve ALL existing behavior - no functional changes
6. Return ONLY the optimized code, no explanations""",
        "user_template": """Optimize this code for performance.

Issue: {description}
File: {filename}
Lines {start_line}-{end_line}

```
{context}
```

Return ONLY the optimized code, no markdown fences or explanations."""
    },
    "GOD_FUNCTION": {
        "system": """You are an expert code refactorer. Your task is to break down a large function
into smaller, focused functions while maintaining exact behavioral parity.

Rules:
1. Extract logical blocks into helper functions with clear names
2. Each extracted function should have a single responsibility
3. Use descriptive names that explain WHAT the function does
4. Preserve ALL existing behavior - no functional changes
5. Keep the main function as a coordinator
6. Return ONLY the refactored code, no explanations""",
        "user_template": """Break down this large function into smaller, focused functions.

Issue: {description}
File: {filename}
Lines {start_line}-{end_line}

```
{context}
```

Return ONLY the refactored code, no markdown fences or explanations."""
    }
}


class SimpleRemediator:
    """Sequential, synchronous debt remediator."""
    
    def __init__(
        self,
        registry_path: Path,
        target_repo: Path,
        subtype: str,
        model: str = "gpt-4o-mini",
        dry_run: bool = True
    ):
        self.registry_path = registry_path
        self.target_repo = target_repo
        self.subtype = subtype
        self.model = model
        self.dry_run = dry_run
        self.usage = TokenUsage()
        
        # Initialize OpenAI client
        if HAS_OPENAI and os.environ.get("OPENAI_API_KEY"):
            self.client = OpenAI()
            self.prompts = PROMPTS.get(subtype, PROMPTS["COGNITIVE_COMPLEXITY"])
        else:
            self.client = None
            self.prompts = None
    
    def load_items(self, offset: int = 0, limit: int = 100) -> List[DebtItem]:
        """Load debt items from registry."""
        with open(self.registry_path, 'r', encoding='utf-8') as f:
            registry = json.load(f)
        
        items = []
        for item in registry.get("items", []):
            # Filter by subtype and status
            item_subtype = item.get("subtype", "")
            item_desc = item.get("description", "").lower()
            
            # Match subtype (check both subtype field and description)
            matches_subtype = (
                item_subtype == self.subtype or
                (self.subtype == "COGNITIVE_COMPLEXITY" and "complexity" in item_desc) or
                (self.subtype == "PERFORMANCE" and item.get("type") == "PERFORMANCE")
            )
            
            if not matches_subtype:
                continue
            
            # Skip resolved items
            if item.get("status") == "RESOLVED":
                continue
            
            items.append(DebtItem(
                fingerprint=item.get("fingerprint", ""),
                type=item.get("type", ""),
                subtype=item.get("subtype", ""),
                severity=item.get("severity", "MEDIUM"),
                file=item.get("file", ""),
                start_line=item.get("startLine", item.get("start_line", 1)),
                end_line=item.get("endLine", item.get("end_line")),
                description=item.get("description", ""),
                status=item.get("status", "IDENTIFIED"),
                churn_score=item.get("churnScore", 0),
                metadata=item.get("metadata")
            ))
        
        # Sort by churn score (highest first)
        items.sort(key=lambda x: x.churn_score, reverse=True)
        
        # Apply offset and limit
        return items[offset:offset + limit]
    
    def fix_item(self, item: DebtItem) -> tuple[bool, str]:
        """Apply LLM fix to a single item."""
        if not self.client or not self.prompts:
            return False, "LLM client not initialized"
        
        file_path = Path(item.file)
        if not file_path.exists():
            return False, f"File not found: {file_path}"
        
        try:
            # Read file
            try:
                content = file_path.read_text(encoding='utf-8')
            except UnicodeDecodeError:
                content = file_path.read_text(encoding='latin-1')
            
            original_content = content
            lines = content.split('\n')
            
            # Get context around the issue
            start = max(0, item.start_line - 5)
            if item.end_line and item.end_line > item.start_line:
                end = min(len(lines), item.end_line + 5)
            else:
                end = min(len(lines), item.start_line + 100)
            
            context_lines = lines[start:end]
            context = '\n'.join(context_lines)
            
            # Build prompt
            user_prompt = self.prompts["user_template"].format(
                description=item.description,
                filename=file_path.name,
                start_line=start + 1,
                end_line=end,
                context=context
            )
            
            # Call OpenAI (synchronous, no async issues!)
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": self.prompts["system"]},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0,
                max_tokens=min(max(4000, len(context) // 3), 8000)
            )
            
            # Track usage
            if response.usage:
                self.usage.add(response.usage.prompt_tokens, response.usage.completion_tokens)
            
            fixed_context = response.choices[0].message.content.strip()
            
            # Remove markdown code blocks if present
            if fixed_context.startswith("```"):
                fixed_context = re.sub(r'^```\w*\n?', '', fixed_context)
                fixed_context = re.sub(r'\n?```$', '', fixed_context)
            
            # Replace context in file
            fixed_lines = fixed_context.split('\n')
            lines[start:end] = fixed_lines
            new_content = '\n'.join(lines)
            
            if new_content != original_content:
                if not self.dry_run:
                    file_path.write_text(new_content, encoding='utf-8')
                return True, f"Fixed: {file_path.name}"
            else:
                return False, "No changes needed"
            
        except Exception as e:
            return False, f"Error: {str(e)}"
    
    def run(self, items: List[DebtItem]) -> Dict[str, Any]:
        """Process all items sequentially."""
        results = {
            "total": len(items),
            "fixed": 0,
            "skipped": 0,
            "failed": 0,
            "errors": []
        }
        
        print(f"\nProcessing {len(items)} {self.subtype} items...")
        print(f"Target repo: {self.target_repo}")
        print(f"Dry run: {self.dry_run}")
        print(f"Model: {self.model}")
        print("-" * 60)
        
        for i, item in enumerate(items, 1):
            filename = Path(item.file).name
            print(f"[{i}/{len(items)}] {filename}:{item.start_line}...", end=" ", flush=True)
            
            success, message = self.fix_item(item)
            
            if success and "Fixed" in message:
                results["fixed"] += 1
                print(f"FIXED")
            elif "No changes" in message:
                results["skipped"] += 1
                print(f"SKIP (no changes needed)")
            else:
                results["failed"] += 1
                results["errors"].append(f"{filename}: {message}")
                print(f"FAIL ({message[:50]})")
            
            # Small delay to avoid rate limiting
            time.sleep(0.5)
        
        return results
    
    def print_summary(self, results: Dict[str, Any]):
        """Print final summary."""
        print("\n" + "=" * 60)
        print("SUMMARY")
        print("=" * 60)
        print(f"Total items:  {results['total']}")
        print(f"Fixed:        {results['fixed']}")
        print(f"Skipped:      {results['skipped']}")
        print(f"Failed:       {results['failed']}")
        print(f"\nAPI Usage:")
        print(f"  Calls:         {self.usage.api_calls}")
        print(f"  Input tokens:  {self.usage.input_tokens:,}")
        print(f"  Output tokens: {self.usage.output_tokens:,}")
        print(f"  Est. cost:     ${self.usage.cost(self.model):.4f}")
        
        if results["errors"]:
            print(f"\nErrors ({len(results['errors'])}):")
            for err in results["errors"][:10]:
                print(f"  - {err}")
            if len(results["errors"]) > 10:
                print(f"  ... and {len(results['errors']) - 10} more")


def main():
    import argparse
    
    parser = argparse.ArgumentParser(description="Simple sequential debt remediation")
    parser.add_argument("--subtype", required=True, 
                        choices=["COGNITIVE_COMPLEXITY", "PERFORMANCE", "GOD_FUNCTION"],
                        help="Debt subtype to fix")
    parser.add_argument("--target-repo", default="C:\\Dev\\SMMS",
                        help="Target repository path")
    parser.add_argument("--registry", default=None,
                        help="Path to debt-registry.json")
    parser.add_argument("--offset", type=int, default=0,
                        help="Skip first N items (for parallel batches)")
    parser.add_argument("--limit", type=int, default=50,
                        help="Max items to process")
    parser.add_argument("--model", default="gpt-4o-mini",
                        help="OpenAI model to use")
    parser.add_argument("--execute", action="store_true",
                        help="Actually apply fixes (default is dry-run)")
    
    args = parser.parse_args()
    
    # Find registry
    if args.registry:
        registry_path = Path(args.registry)
    else:
        registry_path = Path(__file__).parent.parent.parent.parent / "debt-registry.json"
    
    if not registry_path.exists():
        print(f"Error: Registry not found at {registry_path}")
        sys.exit(1)
    
    # Check OpenAI key
    if not os.environ.get("OPENAI_API_KEY"):
        print("Error: OPENAI_API_KEY not set")
        sys.exit(1)
    
    print("=" * 60)
    print(f"Simple Remediation Runner - {args.subtype}")
    print("=" * 60)
    
    remediator = SimpleRemediator(
        registry_path=registry_path,
        target_repo=Path(args.target_repo),
        subtype=args.subtype,
        model=args.model,
        dry_run=not args.execute
    )
    
    items = remediator.load_items(offset=args.offset, limit=args.limit)
    
    if not items:
        print(f"No {args.subtype} items found to process")
        sys.exit(0)
    
    print(f"Found {len(items)} items to process")
    
    if not args.execute:
        print("\n*** DRY RUN MODE - No files will be modified ***")
        print("Use --execute to apply fixes\n")
    
    results = remediator.run(items)
    remediator.print_summary(results)
    
    print("\nDone!")


if __name__ == "__main__":
    main()
