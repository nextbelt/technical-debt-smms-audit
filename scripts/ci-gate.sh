#!/bin/bash
# CI Gate Script for GitHub Actions / GitLab CI
# Enforces The Ratchet: prevents quality regression

set -e

echo "🔒 Technical Debt Control System - CI Gatekeeper"
echo "================================================"

# Run TDCS scan
echo ""
echo "Step 1: Scanning codebase for technical debt..."
npm run tdcs:scan

# Run coverage (assumes Jest is configured)
echo ""
echo "Step 2: Measuring code coverage..."
npm run test:coverage

# Enforce The Ratchet
echo ""
echo "Step 3: Enforcing The Ratchet..."
npm run tdcs:gate

EXIT_CODE=$?

if [ $EXIT_CODE -eq 0 ]; then
  echo ""
  echo "✅ PASSED: The Ratchet check succeeded"
  echo "   - No coverage regressions"
  echo "   - No new debt without waivers"
  echo "   - No expired waivers"
  exit 0
else
  echo ""
  echo "❌ FAILED: The Ratchet check failed"
  echo "   - Review violations above"
  echo "   - Add waivers for new debt OR remediate"
  exit 1
fi
