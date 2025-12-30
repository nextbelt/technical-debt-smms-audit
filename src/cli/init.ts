#!/usr/bin/env node
/**
 * CLI: Initialize TDCS
 * Sets up configuration and creates initial baseline
 */

import { program } from 'commander';
import { writeFileSync, existsSync } from 'fs';
import inquirer from 'inquirer';
import { TDCSConfig } from '@types/index';
import { Logger } from '../utils/logger';

const logger = new Logger('CLI-Init');

program
  .name('tdcs-init')
  .description('Initialize Technical Debt Control System')
  .option('-f, --force', 'Overwrite existing configuration')
  .parse();

const options = program.opts();

async function main(): Promise<void> {
  console.log('🎯 Technical Debt Control System - Initialization\n');

  // Check if already initialized
  if (existsSync('./tdcs.config.json') && !options.force) {
    console.log('❌ TDCS already initialized. Use --force to overwrite.');
    process.exit(1);
  }

  // Interactive configuration
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'maxFileLines',
      message: 'Maximum file lines (Critical threshold):',
      default: 2000,
      validate: (input) => !isNaN(parseInt(input)),
    },
    {
      type: 'input',
      name: 'targetFileLines',
      message: 'Target file lines (Recommended):',
      default: 500,
      validate: (input) => !isNaN(parseInt(input)),
    },
    {
      type: 'input',
      name: 'maxFunctionLines',
      message: 'Maximum function lines:',
      default: 50,
      validate: (input) => !isNaN(parseInt(input)),
    },
    {
      type: 'input',
      name: 'maxComplexity',
      message: 'Maximum cognitive complexity:',
      default: 15,
      validate: (input) => !isNaN(parseInt(input)),
    },
    {
      type: 'input',
      name: 'minCoverage',
      message: 'Minimum coverage percentage:',
      default: 80,
      validate: (input) => !isNaN(parseInt(input)) && parseInt(input) <= 100,
    },
    {
      type: 'confirm',
      name: 'enforceRatchet',
      message: 'Enforce the Ratchet in CI/CD?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'requireWaivers',
      message: 'Require waivers for new debt?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'autoEscalate',
      message: 'Auto-escalate severity in hotspots?',
      default: true,
    },
    {
      type: 'input',
      name: 'includePatterns',
      message: 'File patterns to scan (comma-separated):',
      default: 'src/**/*.ts,src/**/*.js',
      filter: (input) => input.split(',').map((s: string) => s.trim()),
    },
    {
      type: 'input',
      name: 'excludePatterns',
      message: 'File patterns to exclude (comma-separated):',
      default: '**/node_modules/**,**/dist/**,**/*.spec.ts,**/*.test.ts',
      filter: (input) => input.split(',').map((s: string) => s.trim()),
    },
  ]);

  // Create configuration
  const config: TDCSConfig = {
    thresholds: {
      maxFileLines: parseInt(answers.maxFileLines),
      maxFunctionLines: parseInt(answers.maxFunctionLines),
      maxCognitiveComplexity: parseInt(answers.maxComplexity),
      minCoverage: {
        lines: parseInt(answers.minCoverage),
        statements: parseInt(answers.minCoverage),
        functions: parseInt(answers.minCoverage),
        branches: parseInt(answers.minCoverage) - 10,
      },
    },
    rules: {
      enforceRatchet: answers.enforceRatchet,
      requireWaivers: answers.requireWaivers,
      autoEscalateHotspots: answers.autoEscalate,
    },
    scanner: {
      excludePatterns: answers.excludePatterns,
      includePatterns: answers.includePatterns,
      languages: ['typescript', 'javascript', 'python'],
    },
    registry: {
      path: './debt-registry.json',
      backupEnabled: true,
    },
  };

  // Write configuration
  writeFileSync('./tdcs.config.json', JSON.stringify(config, null, 2));
  console.log('\n✅ Configuration created: tdcs.config.json');

  // Create empty registry
  writeFileSync(
    './debt-registry.json',
    JSON.stringify({
      version: '1.0.0',
      lastUpdated: new Date().toISOString(),
      items: [],
    }, null, 2)
  );
  console.log('✅ Registry initialized: debt-registry.json');

  // Create empty baseline
  writeFileSync(
    './baseline.json',
    JSON.stringify({
      coverage: { lines: 0, statements: 0, functions: 0, branches: 0 },
      debtCount: 0,
      debtByType: {},
      debtBySeverity: {},
      totalLines: 0,
      measuredAt: new Date().toISOString(),
      commit: 'initial',
    }, null, 2)
  );
  console.log('✅ Baseline initialized: baseline.json');

  console.log('\n🚀 Next steps:');
  console.log('  1. Run: npm run tdcs:scan    (Scan codebase)');
  console.log('  2. Run: npm run tdcs:report  (View debt report)');
  console.log('  3. Add to CI: npm run tdcs:gate\n');
}

main().catch((error) => {
  logger.error(`Initialization failed: ${error}`);
  process.exit(1);
});
