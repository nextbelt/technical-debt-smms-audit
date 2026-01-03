#!/usr/bin/env node
/**
 * CLI: Scan codebase for technical debt
 */

import { program } from 'commander';
import ora from 'ora';
import chalk from 'chalk';
import { CodeScanner } from '../scanner';
import { DebtClassifier } from '../classifier';
import { DebtRegistry } from '../registry';
import { TDCSConfig } from '../types';
import { readFileSync } from 'fs';
import { Logger } from '../utils/logger';

const logger = new Logger('CLI-Scan');

program
  .name('tdcs-scan')
  .description('Scan codebase for technical debt')
  .option('-v, --verbose', 'Verbose output')
  .option('--fresh', 'Fresh scan: ignore existing registry and disable drift detection')
  .parse();

const opts = program.opts();

async function main(): Promise<void> {
  console.log(chalk.bold.cyan('🔍 Technical Debt Control System - Scanner\n'));

  // Load configuration
  const config: TDCSConfig = JSON.parse(readFileSync('./tdcs.config.json', 'utf-8'));

  const freshScan = opts.fresh || false;
  if (freshScan) {
    console.log(chalk.yellow('⚠️  Fresh scan mode: Creating new baseline, ignoring history\n'));
  }

  const spinner = ora('Initializing scanner...').start();

  try {
    // Initialize components
    const scanner = new CodeScanner();
    const classifier = new DebtClassifier();
    const registry = new DebtRegistry(config.registry.path, config.registry.backupEnabled, freshScan);

    // Scan files
    spinner.text = 'Scanning codebase...';
    const scanResult = await scanner.scanFiles(
      config.scanner.includePatterns,
      config.scanner.excludePatterns
    );

    spinner.text = 'Classifying code smells...';
    const debtItems = await classifier.classifyBatch(scanResult.smells);

    spinner.text = 'Updating registry...';
    registry.upsertBatch(debtItems);

    spinner.succeed(chalk.green('Scan completed!'));

    // Display summary
    console.log(chalk.bold('\n📊 Scan Summary\n'));
    console.log(`Files scanned:     ${scanResult.metrics.totalFiles}`);
    console.log(`Total lines:       ${scanResult.metrics.totalLines}`);
    console.log(`Debt items found:  ${debtItems.length}`);
    console.log(`Hotspots:          ${scanResult.metrics.hotspots.length}\n`);

    // Display stats
    const stats = registry.getStats();
    console.log(chalk.bold('📈 Debt Breakdown\n'));

    console.log(chalk.bold('By Severity:'));
    Object.entries(stats.bySeverity).forEach(([severity, count]) => {
      if (count > 0) {
        const color = getSeverityColor(severity);
        console.log(`  ${color(`${severity}:`.padEnd(12))} ${count}`);
      }
    });

    console.log(chalk.bold('\nBy Type:'));
    Object.entries(stats.byType).forEach(([type, count]) => {
      if (count > 0) {
        console.log(`  ${type.padEnd(20)} ${count}`);
      }
    });

    console.log(chalk.bold('\nBy Status:'));
    Object.entries(stats.byStatus).forEach(([status, count]) => {
      if (count > 0) {
        console.log(`  ${status.padEnd(15)} ${count}`);
      }
    });

    // Display top hotspots
    if (stats.topHotspots.length > 0) {
      console.log(chalk.bold('\n🔥 Top Hotspots\n'));
      stats.topHotspots.slice(0, 5).forEach((hotspot, i) => {
        console.log(`${i + 1}. ${hotspot.file}`);
        console.log(`   Debt: ${hotspot.debtCount} | Churn: ${hotspot.totalChurn}\n`);
      });
    }

    console.log(chalk.bold('\n💡 Next Steps\n'));
    console.log('• Run: npm run tdcs:report  (Generate detailed report)');
    console.log('• Run: npm run tdcs:remediate  (Get AI suggestions)');
    console.log('• Review: debt-registry.json\n');

  } catch (error) {
    spinner.fail(chalk.red('Scan failed'));
    if (error instanceof Error) {
      logger.error(`Scan error: ${error.message}`);
      logger.error(`Stack: ${error.stack}`);
      console.error(chalk.red('\n❌ Error Details:'));
      console.error(error.message);
      if (error.stack) {
        console.error('\nStack trace:');
        console.error(error.stack);
      }
    } else {
      logger.error(`Scan error: ${error}`);
    }
    process.exit(1);
  }
}

function getSeverityColor(severity: string): (s: string) => string {
  switch (severity) {
    case 'CRITICAL': return chalk.red.bold;
    case 'HIGH': return chalk.red;
    case 'MEDIUM': return chalk.yellow;
    case 'LOW': return chalk.blue;
    default: return chalk.gray;
  }
}

main();
