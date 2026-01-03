#!/usr/bin/env node
/**
 * CLI: Run Multi-Agent Orchestrated Scan
 * 
 * Coordinates specialized workers for comprehensive codebase analysis:
 * - Backend Worker: Python/FastAPI
 * - Frontend Worker: React/TypeScript
 * - Admin Worker: Admin panels
 * - Mobile Worker: React Native
 * - Architecture Worker: Cross-stack
 */

import { program } from 'commander';
import ora from 'ora';
import chalk from 'chalk';
import { MCPOrchestrator } from '../orchestrator';
import { DebtRegistry } from '../registry';
import { TDCSConfig } from '../types';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import * as path from 'path';
import { Logger } from '../utils/logger';

const logger = new Logger('CLI-Orchestrate');

program
  .name('tdcs-orchestrate')
  .description('Run multi-agent orchestrated scan with specialized workers')
  .option('-c, --config <path>', 'Path to tdcs.config.json', './tdcs.config.json')
  .option('-m, --mcp-config <path>', 'Path to MCP config', './config/tdcs.mcp.json')
  .option('-v, --verbose', 'Verbose output')
  .option('--workers <list>', 'Comma-separated list of workers to run (e.g., backend,frontend)')
  .option('--parallel', 'Run workers in parallel (default)', true)
  .option('--sequential', 'Run workers sequentially')
  .parse();

const options = program.opts();

async function main(): Promise<void> {
  console.log(chalk.bold.magenta('\n🤖 TDCS Multi-Agent Orchestrator\n'));
  console.log(chalk.gray('Coordinating specialized workers for comprehensive analysis...\n'));

  // Load configurations
  if (!existsSync(options.config)) {
    console.error(chalk.red(`Config not found: ${options.config}`));
    process.exit(1);
  }

  if (!existsSync(options.mcpConfig)) {
    console.error(chalk.red(`MCP config not found: ${options.mcpConfig}`));
    console.log(chalk.yellow('Run: npm run tdcs:init to create configuration files'));
    process.exit(1);
  }

  const config: TDCSConfig = JSON.parse(readFileSync(options.config, 'utf-8'));
  const spinner = ora('Initializing orchestrator...').start();

  try {
    // Initialize orchestrator
    const orchestrator = new MCPOrchestrator(
      options.mcpConfig,
      config.targetPath || '.'
    );

    spinner.text = 'Launching workers...';

    // Execute multi-agent scan
    const result = await orchestrator.execute();

    spinner.succeed(chalk.green('Multi-agent scan completed!'));

    // Display results
    console.log(chalk.bold('\n📊 Orchestration Summary\n'));
    
    console.log(chalk.bold('Execution:'));
    console.log(`  Total time:     ${(result.executionTimeMs / 1000).toFixed(2)}s`);
    console.log(`  Files processed: ${result.totalFilesProcessed}`);
    console.log(`  Total smells:    ${result.totalSmells}`);
    console.log(`  Debt items:      ${result.totalDebtItems}`);

    console.log(chalk.bold('\n🔧 Worker Results:\n'));

    for (const worker of result.workerResults) {
      const status = worker.errors.length === 0 
        ? chalk.green('✓') 
        : chalk.yellow('⚠');
      
      console.log(`${status} ${chalk.bold(worker.workerName)}`);
      console.log(`    Files: ${worker.filesProcessed.toString().padStart(4)} | Smells: ${worker.smells.length.toString().padStart(4)} | Time: ${(worker.executionTimeMs / 1000).toFixed(2)}s`);
      
      if (worker.errors.length > 0) {
        console.log(chalk.yellow(`    Errors: ${worker.errors.join(', ')}`));
      }
    }

    // Severity breakdown
    const severityCounts = {
      CRITICAL: 0,
      HIGH: 0,
      MEDIUM: 0,
      LOW: 0,
    };

    for (const smell of result.aggregatedSmells) {
      const sev = smell.severity as keyof typeof severityCounts;
      if (sev in severityCounts) {
        severityCounts[sev]++;
      }
    }

    console.log(chalk.bold('\n📈 Severity Breakdown:\n'));
    if (severityCounts.CRITICAL > 0) {
      console.log(chalk.red.bold(`  CRITICAL: ${severityCounts.CRITICAL}`));
    }
    if (severityCounts.HIGH > 0) {
      console.log(chalk.red(`  HIGH:     ${severityCounts.HIGH}`));
    }
    if (severityCounts.MEDIUM > 0) {
      console.log(chalk.yellow(`  MEDIUM:   ${severityCounts.MEDIUM}`));
    }
    if (severityCounts.LOW > 0) {
      console.log(chalk.blue(`  LOW:      ${severityCounts.LOW}`));
    }

    // Display cross-stack correlations
    if (result.crossStackCorrelations && result.crossStackCorrelations.length > 0) {
      console.log(chalk.bold.magenta('\n🔗 Cross-Stack Correlations:\n'));
      
      for (const correlation of result.crossStackCorrelations) {
        const severityColor = correlation.severity === 'CRITICAL' 
          ? chalk.red.bold 
          : chalk.yellow.bold;
        
        console.log(`${severityColor(`[${correlation.type}]`)} ${correlation.description}`);
        console.log(chalk.gray(`   Recommendation: ${correlation.recommendation}`));
        console.log(chalk.gray(`   Related files: ${correlation.relatedSmells.length}`));
        console.log('');
      }
    }

    // Update registry with aggregated results
    spinner.start('Updating debt registry...');
    const registry = new DebtRegistry(config.registry.path, config.registry.backupEnabled);
    
    // Classify aggregated smells
    const { DebtClassifier } = await import('../classifier');
    const classifier = new DebtClassifier();
    const debtItems = await classifier.classifyBatch(result.aggregatedSmells);
    
    registry.upsertBatch(debtItems);
    spinner.succeed(chalk.green(`Registry updated with ${debtItems.length} debt items`));

    // Generate summary report
    const summaryPath = path.join('reports', 'orchestrator-summary.md');
    const summary = orchestrator.generateSummary(result);
    writeFileSync(summaryPath, summary);
    console.log(chalk.gray(`\nSummary saved to: ${summaryPath}`));

    // Next steps
    console.log(chalk.bold('\n💡 Next Steps\n'));
    console.log('• Run: npm run tdcs:report -- --format html');
    console.log('• Run: npm run tdcs:remediate');
    console.log('• Review: debt-registry.json\n');

  } catch (error) {
    spinner.fail(chalk.red('Orchestration failed'));
    if (error instanceof Error) {
      logger.error(`Error: ${error.message}`);
      console.error(chalk.red(`\n${error.message}`));
      if (options.verbose && error.stack) {
        console.error(chalk.gray(error.stack));
      }
    }
    process.exit(1);
  }
}

main();
