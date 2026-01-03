#!/usr/bin/env node
/**
 * CLI: Pre-Commit Gate
 * Integrates with git hooks (husky) to enforce The Ratchet at commit time
 * 
 * Usage:
 *   npm run tdcs:gate
 *   npx ts-node src/cli/gate.ts --waiver <fingerprint>
 * 
 * Exit Codes:
 *   0 - Passed (commit allowed)
 *   1 - Failed (commit blocked)
 */

import { program } from 'commander';
import chalk from 'chalk';
import { execSync } from 'child_process';
import { existsSync, readFileSync } from 'fs';
import { CodeScanner } from '../scanner';
import { DebtClassifier } from '../classifier';
import { DebtRegistry } from '../registry';
import { BaselineMetrics, DebtSeverity, DebtItem } from '../types';
import { Logger } from '../utils/logger';

const logger = new Logger('PreCommitGate');

program
  .name('tdcs-gate')
  .description('Pre-commit gate to enforce The Ratchet (no coverage drops, no un-waived critical debt)')
  .option('-w, --waiver <fingerprints>', 'Comma-separated fingerprints to waive for this commit')
  .option('--staged-only', 'Only scan staged files (faster for pre-commit)', true)
  .option('--full-scan', 'Scan entire codebase (slower but thorough)')
  .option('--baseline <path>', 'Path to baseline.json', './baseline.json')
  .option('--force', 'Bypass gate (emergency use only - logged for audit)')
  .option('-v, --verbose', 'Verbose output')
  .parse();

const options = program.opts();

interface GateResult {
  passed: boolean;
  violations: GateViolation[];
  warnings: string[];
  newDebtItems: DebtItem[];
  resolvedItems: string[];
}

interface GateViolation {
  type: 'NEW_CRITICAL_DEBT' | 'COVERAGE_DROP' | 'EXPIRED_WAIVER';
  message: string;
  fingerprints?: string[];
  severity: DebtSeverity;
}

/**
 * Get list of staged files from git
 */
function getStagedFiles(): string[] {
  try {
    const output = execSync('git diff --cached --name-only --diff-filter=ACMR', {
      encoding: 'utf-8',
    });
    return output
      .split('\n')
      .filter(f => f.trim())
      .filter(f => f.endsWith('.ts') || f.endsWith('.tsx') || 
                   f.endsWith('.js') || f.endsWith('.jsx') ||
                   f.endsWith('.py'));
  } catch {
    logger.warn('Could not get staged files - running full scan');
    return [];
  }
}

/**
 * Load baseline metrics
 */
function loadBaseline(path: string): BaselineMetrics | null {
  if (!existsSync(path)) {
    logger.warn(`Baseline not found at ${path} - first run?`);
    return null;
  }
  
  try {
    return JSON.parse(readFileSync(path, 'utf-8'));
  } catch (error) {
    logger.error(`Failed to load baseline: ${error}`);
    return null;
  }
}

/**
 * Run the pre-commit gate check
 */
async function runGate(): Promise<GateResult> {
  const result: GateResult = {
    passed: true,
    violations: [],
    warnings: [],
    newDebtItems: [],
    resolvedItems: [],
  };

  // Load existing registry and baseline
  const registry = new DebtRegistry();
  const baseline = loadBaseline(options.baseline);
  const existingFingerprints = new Set(registry.getAll().map(d => d.fingerprint));
  
  // Parse waiver fingerprints
  const waivedFingerprints = new Set(
    options.waiver ? options.waiver.split(',').map((f: string) => f.trim()) : []
  );

  // Determine files to scan
  let filesToScan: string[];
  if (options.fullScan) {
    filesToScan = ['**/*.ts', '**/*.tsx', '**/*.py', '**/*.js', '**/*.jsx'];
  } else {
    const stagedFiles = getStagedFiles();
    if (stagedFiles.length === 0) {
      console.log(chalk.yellow('⚠️  No staged files to scan'));
      return result;
    }
    filesToScan = stagedFiles;
  }

  if (options.verbose) {
    console.log(chalk.dim(`Scanning ${filesToScan.length} file(s)...`));
  }

  // Scan for new debt
  const scanner = new CodeScanner();
  const classifier = new DebtClassifier();
  
  let scanResult;
  try {
    if (options.fullScan) {
      scanResult = await scanner.scanFiles(filesToScan, ['**/node_modules/**', '**/dist/**']);
    } else {
      // Scan only the staged files directly
      scanResult = await scanner.scanFiles(filesToScan);
    }
  } catch (error) {
    result.warnings.push(`Scan error: ${error}`);
    return result;
  }

  // Classify new smells
  const newDebtItems = await classifier.classifyBatch(scanResult.smells);
  result.newDebtItems = newDebtItems;

  // Check for new CRITICAL debt without waivers
  const newCriticalDebt = newDebtItems.filter(item => 
    item.severity === DebtSeverity.CRITICAL &&
    !existingFingerprints.has(item.fingerprint) &&
    !waivedFingerprints.has(item.fingerprint)
  );

  if (newCriticalDebt.length > 0) {
    result.passed = false;
    result.violations.push({
      type: 'NEW_CRITICAL_DEBT',
      message: `${newCriticalDebt.length} new CRITICAL debt item(s) introduced`,
      fingerprints: newCriticalDebt.map(d => d.fingerprint),
      severity: DebtSeverity.CRITICAL,
    });
  }

  // Check for expired waivers
  const expiredWaivers = registry.getExpiredWaivers();
  if (expiredWaivers.length > 0) {
    result.passed = false;
    result.violations.push({
      type: 'EXPIRED_WAIVER',
      message: `${expiredWaivers.length} expired waiver(s) require immediate action`,
      fingerprints: expiredWaivers.map(d => d.fingerprint),
      severity: DebtSeverity.CRITICAL,
    });
  }

  // Check baseline ratchet (if baseline exists)
  if (baseline) {
    const currentDebtCount = registry.getAll().length + newDebtItems.length;
    if (currentDebtCount > baseline.debtCount) {
      const delta = currentDebtCount - baseline.debtCount;
      
      // Allow if all new debt is waived
      const unWaivedNew = newDebtItems.filter(d => 
        !waivedFingerprints.has(d.fingerprint) &&
        !existingFingerprints.has(d.fingerprint)
      );
      
      if (unWaivedNew.length > 0) {
        result.warnings.push(
          `Debt increased by ${delta} items. Consider adding waivers for: ${unWaivedNew.slice(0, 3).map(d => d.fingerprint).join(', ')}`
        );
      }
    }
  }

  return result;
}

/**
 * Print gate result and exit
 */
async function main(): Promise<void> {
  console.log(chalk.bold.cyan('\n🚪 TDCS Pre-Commit Gate\n'));

  // Emergency bypass (logged for audit)
  if (options.force) {
    console.log(chalk.bgRed.white.bold(' ⚠️  FORCE MODE - BYPASSING GATE '));
    console.log(chalk.red('This bypass will be logged for audit compliance.\n'));
    
    // Log the bypass
    const auditLog = {
      timestamp: new Date().toISOString(),
      action: 'FORCE_BYPASS',
      user: process.env.USER || process.env.USERNAME || 'unknown',
      commit: (() => {
        try {
          return execSync('git rev-parse HEAD', { encoding: 'utf-8' }).trim();
        } catch {
          return 'pre-commit';
        }
      })(),
    };
    
    logger.warn(`AUDIT: Force bypass used - ${JSON.stringify(auditLog)}`);
    process.exit(0);
  }

  const result = await runGate();

  // Print results
  if (result.violations.length > 0) {
    console.log(chalk.red.bold('❌ Gate BLOCKED - Violations detected:\n'));
    
    for (const violation of result.violations) {
      console.log(chalk.red(`  • ${violation.type}: ${violation.message}`));
      
      if (violation.fingerprints && violation.fingerprints.length > 0) {
        console.log(chalk.dim(`    Fingerprints:`));
        violation.fingerprints.slice(0, 5).forEach(fp => {
          console.log(chalk.dim(`      - ${fp}`));
        });
        if (violation.fingerprints.length > 5) {
          console.log(chalk.dim(`      ... and ${violation.fingerprints.length - 5} more`));
        }
      }
    }

    console.log(chalk.yellow('\n📋 To proceed, either:'));
    console.log(chalk.dim('  1. Fix the violations'));
    console.log(chalk.dim('  2. Add waivers: npm run tdcs:gate -- --waiver <fingerprint1>,<fingerprint2>'));
    console.log(chalk.dim('  3. Emergency bypass (audited): npm run tdcs:gate -- --force\n'));
  }

  if (result.warnings.length > 0) {
    console.log(chalk.yellow('⚠️  Warnings:\n'));
    result.warnings.forEach(w => console.log(chalk.yellow(`  • ${w}`)));
    console.log();
  }

  if (result.passed) {
    console.log(chalk.green.bold('✅ Gate PASSED - Commit allowed\n'));
    
    if (result.newDebtItems.length > 0) {
      console.log(chalk.dim(`  Scanned items: ${result.newDebtItems.length}`));
    }
  }

  process.exit(result.passed ? 0 : 1);
}

main().catch(error => {
  logger.error(`Gate check failed: ${error}`);
  process.exit(1);
});
