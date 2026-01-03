#!/usr/bin/env node
/**
 * CLI: AI Remediation Advisor
 * Get AI-generated remediation plans for debt items
 * 
 * Features:
 * - Interactive debt item selection
 * - AI-generated remediation plans
 * - Sandbox mode for automatic refactoring attempts
 */

import { program } from 'commander';
import inquirer from 'inquirer';
import ora from 'ora';
import chalk from 'chalk';
import { execSync } from 'child_process';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { DebtRegistry } from '../registry';
import { AIRemediationEngine } from '../ai-advisor';
import { DebtItem, RemediationPlan } from '../types';
import { Logger } from '../utils/logger';

const logger = new Logger('CLI-Remediate');

program
  .name('tdcs-remediate')
  .description('Get AI remediation suggestions for technical debt')
  .option('-a, --api-key <key>', 'Anthropic API key (or set ANTHROPIC_API_KEY env var)')
  .option('-f, --fingerprint <id>', 'Specific debt item fingerprint')
  .option('--all', 'Generate plans for all debt items (respects --severity filter)')
  .option('-s, --severity <level>', 'Filter by severity: CRITICAL, HIGH, MEDIUM, LOW, or ALL', 'CRITICAL')
  .option('-t, --type <type>', 'Filter by debt type (e.g., N_PLUS_ONE, LARGE_FILE)')
  .option('--limit <n>', 'Maximum number of items to process', parseInt)
  .option('--apply-sandbox', 'Create a sandbox branch and attempt to apply simple fixes')
  .option('--dry-run', 'Show what sandbox would do without making changes')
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
    // Filter by severity and type
    const severityFilter = options.severity?.toUpperCase() || 'CRITICAL';
    const typeFilter = options.type?.toUpperCase();
    
    debtItems = registry.filter((item) => {
      // Skip items that already have remediation plans
      if (item.remediation) return false;
      
      // Severity filter
      if (severityFilter !== 'ALL' && item.severity !== severityFilter) return false;
      
      // Type filter (if specified)
      if (typeFilter && item.type !== typeFilter) return false;
      
      return true;
    });
    
    // Apply limit if specified
    if (options.limit && options.limit > 0) {
      debtItems = debtItems.slice(0, options.limit);
    }
    
    console.log(chalk.yellow(`Found ${debtItems.length} ${severityFilter} items without plans${typeFilter ? ` (type: ${typeFilter})` : ''}\n`));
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

        // Sandbox Mode: Attempt to apply simple fixes
        if (options.applySandbox) {
          await applySandboxFixes(item, plan, options.dryRun);
        }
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

// ═══════════════════════════════════════════════════════════════
// SANDBOX MODE - Automated Fix Attempts
// ═══════════════════════════════════════════════════════════════

/**
 * Create a sandbox branch and attempt to apply simple fixes
 */
async function applySandboxFixes(
  item: DebtItem,
  plan: RemediationPlan,
  dryRun: boolean
): Promise<void> {
  const fingerprint = item.fingerprint.slice(0, 12);
  const branchName = `tdcs/refactor-${fingerprint}`;
  
  console.log(chalk.bold.cyan('\n🧪 Sandbox Mode\n'));

  if (dryRun) {
    console.log(chalk.yellow('  [DRY RUN] Would create branch:'), branchName);
    console.log(chalk.yellow('  [DRY RUN] Would attempt fixes for:'), item.file);
    return;
  }

  // Check if we're in a git repo
  try {
    execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
  } catch {
    console.log(chalk.red('  ❌ Not in a git repository - cannot create sandbox branch'));
    return;
  }

  // Check for uncommitted changes
  try {
    const status = execSync('git status --porcelain', { encoding: 'utf-8' });
    if (status.trim()) {
      console.log(chalk.yellow('  ⚠️  Uncommitted changes detected. Stashing...'));
      execSync('git stash push -m "TDCS sandbox stash"');
    }
  } catch (error) {
    console.log(chalk.red(`  ❌ Git status check failed: ${error}`));
    return;
  }

  // Create sandbox branch
  try {
    console.log(chalk.dim(`  Creating branch: ${branchName}`));
    execSync(`git checkout -b ${branchName}`, { stdio: 'pipe' });
  } catch {
    // Branch might already exist
    try {
      execSync(`git checkout ${branchName}`, { stdio: 'pipe' });
      console.log(chalk.dim(`  Switched to existing branch: ${branchName}`));
    } catch (error) {
      console.log(chalk.red(`  ❌ Failed to create/switch branch: ${error}`));
      return;
    }
  }

  // Attempt simple fixes based on debt type
  const fixApplied = await attemptSimpleFix(item, plan);

  if (fixApplied) {
    // Commit the fix
    try {
      execSync(`git add "${item.file}"`, { stdio: 'pipe' });
      execSync(
        `git commit -m "refactor(tdcs): Auto-fix ${item.type} in ${item.file.split('/').pop()}\n\nFingerprint: ${item.fingerprint}\nGenerated by TDCS Sandbox Mode"`,
        { stdio: 'pipe' }
      );
      console.log(chalk.green('  ✅ Fix committed to sandbox branch'));
      console.log(chalk.dim(`  Branch: ${branchName}`));
      console.log(chalk.dim('  Review and merge when ready, or delete to discard'));
    } catch (error) {
      console.log(chalk.red(`  ❌ Commit failed: ${error}`));
    }
  }

  // Switch back to original branch
  try {
    execSync('git checkout -', { stdio: 'pipe' });
    console.log(chalk.dim('  Returned to original branch'));
  } catch {
    console.log(chalk.yellow('  ⚠️  Could not return to original branch'));
  }
}

/**
 * Attempt to apply simple, safe fixes
 * Returns true if a fix was applied
 */
async function attemptSimpleFix(item: DebtItem, _plan: RemediationPlan): Promise<boolean> {
  if (!existsSync(item.file)) {
    console.log(chalk.red(`  ❌ File not found: ${item.file}`));
    return false;
  }

  const content = readFileSync(item.file, 'utf-8');
  let modified = content;
  let fixDescription = '';

  const smellType = item.description.split(':')[0].toUpperCase();

  // Fix 1: SILENT_CATCH - Add error logging
  if (smellType.includes('SILENT_CATCH') || item.description.includes('Silent catch')) {
    modified = fixSilentCatch(content, item.startLine);
    fixDescription = 'Added error logging to silent catch block';
  }

  // Fix 2: MAGIC_NUMBERS - Extract to constant (simple cases)
  else if (smellType.includes('MAGIC_NUMBER')) {
    const result = fixMagicNumber(content, item.startLine, item.description);
    modified = result.content;
    fixDescription = result.description;
  }

  // Fix 3: MISSING_DOCUMENTATION - Add placeholder JSDoc/docstring
  else if (smellType.includes('MISSING_DOCUMENTATION') || smellType.includes('MISSING_DOC')) {
    modified = fixMissingDocumentation(content, item.startLine, item.file);
    fixDescription = 'Added documentation placeholder';
  }

  // Fix 4: UNHANDLED_PROMISE - Wrap in try/catch
  else if (smellType.includes('UNHANDLED_PROMISE')) {
    // This is more complex - skip for now
    console.log(chalk.yellow('  ⚠️  UNHANDLED_PROMISE requires manual review'));
    return false;
  }

  // Check if anything changed
  if (modified === content) {
    console.log(chalk.yellow(`  ⚠️  No automatic fix available for: ${smellType}`));
    console.log(chalk.dim('  This debt type requires manual refactoring'));
    return false;
  }

  // Write the fix
  writeFileSync(item.file, modified, 'utf-8');
  console.log(chalk.green(`  ✅ Applied fix: ${fixDescription}`));
  
  return true;
}

/**
 * Fix silent catch blocks by adding error logging
 */
function fixSilentCatch(content: string, lineNumber: number): string {
  const lines = content.split('\n');
  const targetLine = lines[lineNumber - 1];
  
  // Find the catch block body
  if (!targetLine) return content;
  
  // Look for empty catch body
  for (let i = lineNumber - 1; i < Math.min(lines.length, lineNumber + 5); i++) {
    const line = lines[i];
    
    // Python: except ... pass
    if (line.includes('pass') && lines[i - 1]?.match(/except|catch/)) {
      const indent = line.match(/^(\s*)/)?.[1] || '    ';
      lines[i] = `${indent}# TODO: Implement proper error handling\n${indent}logger.error(f"Error occurred: {e}")`;
      break;
    }
    
    // JS/TS: catch { } or catch { // comment }
    if (line.match(/catch\s*\([^)]*\)\s*\{\s*\}/) || 
        line.match(/catch\s*\([^)]*\)\s*\{\s*\/\//)) {
      const indent = line.match(/^(\s*)/)?.[1] || '  ';
      const errorVar = line.match(/catch\s*\(([^)]+)\)/)?.[1] || 'error';
      lines[i] = line.replace(
        /\{\s*\}|\{\s*\/\/[^}]*\}/,
        `{\n${indent}  // TODO: Implement proper error handling\n${indent}  console.error('Error:', ${errorVar});\n${indent}}`
      );
      break;
    }
  }
  
  return lines.join('\n');
}

/**
 * Fix magic numbers by extracting to a constant
 */
function fixMagicNumber(content: string, lineNumber: number, description: string): { content: string; description: string } {
  const lines = content.split('\n');
  const targetLine = lines[lineNumber - 1];
  
  if (!targetLine) return { content, description: 'No fix applied' };
  
  // Extract the magic number from description
  const numberMatch = description.match(/Magic number (\d+)/);
  if (!numberMatch) return { content, description: 'Could not identify magic number' };
  
  const magicNumber = numberMatch[1];
  
  // Generate constant name based on common patterns
  let constName = 'EXTRACTED_CONSTANT';
  const num = parseInt(magicNumber, 10);
  
  if (num === 86400 || num === 86400000) constName = 'SECONDS_PER_DAY';
  else if (num === 3600 || num === 3600000) constName = 'SECONDS_PER_HOUR';
  else if (num === 604800) constName = 'SECONDS_PER_WEEK';
  else if (num === 1440) constName = 'MINUTES_PER_DAY';
  else if (num > 1000000) constName = 'MILLISECONDS_CONSTANT';
  else constName = `CONSTANT_${magicNumber}`;
  
  // Find the appropriate place to add the constant
  const isPython = content.includes('def ') && !content.includes('function ');
  
  if (isPython) {
    // Add at top of file after imports
    let insertIndex = 0;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].match(/^(?:import|from)/)) {
        insertIndex = i + 1;
      } else if (insertIndex > 0 && lines[i].trim() && !lines[i].startsWith('#')) {
        break;
      }
    }
    lines.splice(insertIndex, 0, `\n${constName} = ${magicNumber}  # Extracted by TDCS`);
    // Update target line (now shifted by 1)
    lines[lineNumber] = lines[lineNumber].replace(new RegExp(`\\b${magicNumber}\\b`), constName);
  } else {
    // JavaScript/TypeScript
    let insertIndex = 0;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].match(/^import/)) {
        insertIndex = i + 1;
      } else if (insertIndex > 0 && lines[i].trim() && !lines[i].startsWith('//')) {
        break;
      }
    }
    lines.splice(insertIndex, 0, `\nconst ${constName} = ${magicNumber}; // Extracted by TDCS`);
    // Update target line
    lines[lineNumber] = lines[lineNumber].replace(new RegExp(`\\b${magicNumber}\\b`), constName);
  }
  
  return { 
    content: lines.join('\n'), 
    description: `Extracted ${magicNumber} to ${constName}` 
  };
}

/**
 * Fix missing documentation by adding placeholder
 */
function fixMissingDocumentation(content: string, lineNumber: number, filePath: string): string {
  const lines = content.split('\n');
  const targetLine = lines[lineNumber - 1];
  
  if (!targetLine) return content;
  
  const indent = targetLine.match(/^(\s*)/)?.[1] || '';
  const isPython = filePath.endsWith('.py');
  
  // Extract function/class name
  const funcMatch = targetLine.match(/(?:def|function|async\s+function|class)\s+(\w+)/);
  const arrowMatch = targetLine.match(/(?:const|let)\s+(\w+)\s*=/);
  const name = funcMatch?.[1] || arrowMatch?.[1] || 'Unknown';
  
  let docBlock: string;
  
  if (isPython) {
    docBlock = `${indent}"""
${indent}TODO: Document ${name}

${indent}Args:
${indent}    [Add parameters]

${indent}Returns:
${indent}    [Add return description]
${indent}"""`;
  } else {
    docBlock = `${indent}/**
${indent} * TODO: Document ${name}
${indent} * 
${indent} * @param [Add parameters]
${indent} * @returns [Add return description]
${indent} */`;
  }
  
  // Insert before the function definition
  lines.splice(lineNumber - 1, 0, docBlock);
  
  return lines.join('\n');
}

main().catch((error) => {
  logger.error(`Remediation failed: ${error}`);
  process.exit(1);
});
