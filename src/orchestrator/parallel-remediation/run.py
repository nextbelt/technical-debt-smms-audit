#!/usr/bin/env python3
"""
Quick runner script for the Parallel Remediation Orchestrator.
Usage:
    python run.py                    # Dry run (preview mode)
    python run.py --execute          # Actually execute fixes
    python run.py --limit 100        # Test with 100 items first
    python run.py --use-llm          # Use OpenAI for complex fixes
    python run.py --execute --use-llm --limit 100  # Test LLM with 100 items
    python run.py --subtype COGNITIVE_COMPLEXITY   # Filter by subtype
    python run.py --subtype PERFORMANCE            # Performance issues (N+1, SYNC_IN_ASYNC)
"""

import os
import sys
from pathlib import Path
from dotenv import load_dotenv

# Load .env from project root
env_path = Path(__file__).parent.parent.parent.parent / ".env"
load_dotenv(env_path)

# Add parent directory to path
sys.path.insert(0, str(Path(__file__).parent))

def main():
    import argparse
    
    parser = argparse.ArgumentParser(description="Run the Parallel Remediation Orchestrator")
    parser.add_argument("--execute", action="store_true", help="Actually execute (default is dry-run)")
    parser.add_argument("--repo", type=str, help="Repository path (for git operations)")
    parser.add_argument("--target-repo", type=str, help="Path to source files (e.g., C:\\Dev\\SMMS)")
    parser.add_argument("--registry", type=str, help="Registry JSON path")
    parser.add_argument("--limit", type=int, help="Limit to first N items (for cost testing)")
    parser.add_argument("--use-llm", action="store_true", help="Use OpenAI for complex fixes")
    parser.add_argument("--model", type=str, default="gpt-4o-mini", help="OpenAI model (default: gpt-4o-mini)")
    parser.add_argument("--subtype", type=str, default="CASING_VIOLATION", 
                        help="Debt subtype to fix: CASING_VIOLATION, COGNITIVE_COMPLEXITY, PERFORMANCE, N_PLUS_ONE, SYNC_IN_ASYNC")
    parser.add_argument("--workers", type=int, default=8, help="Number of parallel workers (default: 8)")
    
    args = parser.parse_args()
    
    # Build command-line args for orchestrator
    orchestrator_args = []
    
    if args.repo:
        orchestrator_args.extend(["--repo", args.repo])
    else:
        # Default to TDCS workspace root
        workspace_root = Path(__file__).parent.parent.parent.parent
        orchestrator_args.extend(["--repo", str(workspace_root)])
    
    # Target repo is where the actual source files are
    if args.target_repo:
        orchestrator_args.extend(["--target-repo", args.target_repo])
        print(f"   📂 Target repo (source files): {args.target_repo}")
    else:
        # Auto-detect from registry if files are in a different location
        # Default to C:\Dev\SMMS for SMMS project
        default_target = "C:\\Dev\\SMMS"
        if Path(default_target).exists():
            orchestrator_args.extend(["--target-repo", default_target])
            print(f"   📂 Auto-detected target repo: {default_target}")
    
    if args.registry:
        orchestrator_args.extend(["--registry", args.registry])
    else:
        # Default to workspace debt-registry.json
        workspace_root = Path(__file__).parent.parent.parent.parent
        registry_path = workspace_root / "debt-registry.json"
        orchestrator_args.extend(["--registry", str(registry_path)])
    
    if not args.execute:
        orchestrator_args.append("--dry-run")
        print("\n⚠️  DRY RUN MODE - No changes will be made")
        print("   Use --execute to actually apply fixes\n")
    
    if args.limit:
        orchestrator_args.extend(["--limit", str(args.limit)])
        print(f"   Limiting to first {args.limit} items\n")
    
    if args.use_llm:
        orchestrator_args.append("--use-llm")
        orchestrator_args.extend(["--model", args.model])
        if not os.getenv("OPENAI_API_KEY"):
            print("\n❌ OPENAI_API_KEY not set!")
            print("   Run: $env:OPENAI_API_KEY='your-key-here'")
            return
        print(f"   Using OpenAI ({args.model}) for complex fixes\n")
    
    # Pass subtype filter
    orchestrator_args.extend(["--subtype", args.subtype])
    print(f"   🎯 Targeting subtype: [bold]{args.subtype}[/bold]")
    
    # Pass worker count
    orchestrator_args.extend(["--workers", str(args.workers)])
    print(f"   👷 Workers: {args.workers}")
    
    # Replace sys.argv and run
    sys.argv = ["orchestrator.py"] + orchestrator_args
    
    from orchestrator import main as run_orchestrator
    run_orchestrator()


if __name__ == "__main__":
    main()
