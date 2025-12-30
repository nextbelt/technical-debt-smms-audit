#!/usr/bin/env node
/**
 * CLI: AI Remediation Advisor
 * Get AI-generated remediation plans for debt items
 */

import { program } from 'commander';
import inquirer from 'inquirer';
import ora from 'ora';
import chalk from 'chalk';
import { DebtRegistry } from '../registry';
import { AIRemediationEngine } from '../ai-advisor';
import { DebtItem } from '@types/index';
import { Logger } from '../utils/logger';

const logger = new Logger('CLI-Remediate');

program
  .name('tdcs-remediate')
  .description('Get AI remediation suggestions for technical debt')
  .option('-a, --api-key <key>', 'Anthropic API key (or set ANTHROPIC_API_KEY env var)')
  .option('-f, --fingerprint <id>', 'Specific debt item fingerprint')
  .option('--all', 'Generate plans for all critical debt')
  .parse();

const options = program.opts();

async function main(): Promise<void> {
  console.log(chalk.bold.cyan('🤖 Technical Debt Control System - AI Remediation Advisor\n'));

  const apiKey = options.apiKey || process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.log(chalk.yellow('⚠️  No API key provided. Using fallback remediation plans.\n'));
  }

  const registry = new DebtRegistry();
  const advisor = new AIRemediationEngine(apiKey);

  let debtItems: DebtItem[];

  if (options.fingerprint) {
    // Specific item
    const item = registry.get(options.fingerprint);
    if (!item) {
      console.log(chalk.red(`❌ Debt item not found: ${options.fingerprint}`));
      process.exit(1);
    }
    debtItems = [item];
  } else if (options.all) {
    // All critical items
    debtItems = registry.filter(
      (item) => item.severity === 'CRITICAL' && !item.remediation
    );
    console.log(chalk.yellow(`Found ${debtItems.length} critical items without plans\n`));
  } else {
    // Interactive selection
    const criticalItems = registry.filter((item) => item.severity === 'CRITICAL');

    if (criticalItems.length === 0) {
      console.log(chalk.green('✅ No critical debt items found!'));
      process.exit(0);
    }

    const { selected } = await inquirer.prompt([
      {
        type: 'list',
        name: 'selected',
        message: 'Select debt item to remediate:',
        choices: criticalItems.map((item) => ({
          name: `${item.file} - ${item.description}`,
          value: item,
        })),
      },
    ]);

    debtItems = [selected];
  }

  // Generate plans
  for (const item of debtItems) {
    console.log(chalk.bold(`\n📋 ${item.file}\n`));
    console.log(`Description: ${item.description}`);
    console.log(`Severity: ${chalk.red(item.severity)}`);
    console.log(`Churn Score: ${item.churnScore}/100\n`);

    const spinner = ora('Generating remediation plan...').start();

    try {
      const plan = await advisor.generatePlan(item);

      if (plan) {
        spinner.succeed('Plan generated!');

        console.log(chalk.bold('\n🎯 Remediation Plan\n'));
        console.log(`${plan.plan}\n`);
        console.log(chalk.bold('Estimated Effort:'), plan.estimatedEffort);
        console.log(chalk.bold('Tests Required:'), plan.tests.join(', '));

        if (plan.implementationSteps) {
          console.log(chalk.bold('\nImplementation Steps:\n'));
          plan.implementationSteps.forEach((step, i) => {
            console.log(`${i + 1}. ${step}`);
          });
        }

        // Save plan to registry
        item.remediation = plan;
        registry.upsert(item);
      } else {
        spinner.fail('Failed to generate plan');
      }
    } catch (error) {
      spinner.fail(`Error: ${error}`);
    }
  }

  registry.save();
  console.log(chalk.green('\n✅ Remediation plans saved to registry\n'));
}

main().catch((error) => {
  logger.error(`Remediation failed: ${error}`);
  process.exit(1);
});
