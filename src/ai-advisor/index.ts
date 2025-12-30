/**
 * AI Remediation Engine
 * Advisory system that proposes test-first remediation plans
 */

import Anthropic from '@anthropic-ai/sdk';
import { DebtItem, RemediationPlan } from '@types/index';
import { readFileSync } from 'fs';
import { Logger } from '../utils/logger';

const logger = new Logger('AIAdvisor');

export class AIRemediationEngine {
  private client: Anthropic | null = null;
  private enabled: boolean;

  constructor(apiKey?: string) {
    this.enabled = !!apiKey;
    if (this.enabled) {
      this.client = new Anthropic({ apiKey });
      logger.info('AI Remediation Engine initialized');
    } else {
      logger.warn('AI Remediation Engine disabled (no API key)');
    }
  }

  /**
   * Generate remediation plan for a debt item
   */
  async generatePlan(debtItem: DebtItem): Promise<RemediationPlan | null> {
    if (!this.enabled || !this.client) {
      return this.generateFallbackPlan(debtItem);
    }

    try {
      const fileContent = this.readFileContext(debtItem.file, debtItem.startLine, debtItem.endLine);
      const prompt = this.buildPrompt(debtItem, fileContent);

      const response = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        return this.parseAIResponse(content.text);
      }

      return this.generateFallbackPlan(debtItem);
    } catch (error) {
      logger.error(`AI remediation failed: ${error}`);
      return this.generateFallbackPlan(debtItem);
    }
  }

  /**
   * Build prompt for AI
   */
  private buildPrompt(debtItem: DebtItem, fileContent: string): string {
    return `You are a senior software architect helping to remediate technical debt.

**Debt Item:**
- Type: ${debtItem.type}
- Severity: ${debtItem.severity}
- File: ${debtItem.file}
- Lines: ${debtItem.startLine}-${debtItem.endLine || debtItem.startLine}
- Description: ${debtItem.description}
- Churn Score: ${debtItem.churnScore}/100 (higher = more frequently modified)

**Code Context:**
\`\`\`
${fileContent}
\`\`\`

**Your Task:**
Generate a remediation plan following these principles:
1. **Behavioral Parity:** Propose tests FIRST that validate current behavior
2. **Incremental:** Break down into small, safe steps
3. **Test-Driven:** Each step must have tests that pass before and after
4. **Clear:** Explain WHY each change improves the code

**Output Format (JSON):**
{
  "plan": "High-level description of the refactoring approach",
  "estimatedEffort": "XYZ hours/days",
  "tests": ["test file 1", "test file 2"],
  "implementationSteps": [
    "Step 1: Write tests for current behavior...",
    "Step 2: Extract method X...",
    "Step 3: Verify all tests pass..."
  ]
}

Provide ONLY the JSON object, no markdown formatting.`;
  }

  /**
   * Parse AI response into RemediationPlan
   */
  private parseAIResponse(response: string): RemediationPlan {
    try {
      // Remove markdown code blocks if present
      const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleaned);

      return {
        proposedBy: 'ai-advisor',
        plan: parsed.plan,
        estimatedEffort: parsed.estimatedEffort,
        tests: parsed.tests,
        implementationSteps: parsed.implementationSteps,
      };
    } catch (error) {
      logger.error(`Failed to parse AI response: ${error}`);
      throw error;
    }
  }

  /**
   * Read file context around the debt location
   */
  private readFileContext(file: string, startLine: number, endLine?: number): string {
    try {
      const content = readFileSync(file, 'utf-8');
      const lines = content.split('\n');

      const contextStart = Math.max(0, startLine - 10);
      const contextEnd = Math.min(lines.length, (endLine || startLine) + 10);

      return lines.slice(contextStart, contextEnd).join('\n');
    } catch (error) {
      logger.warn(`Could not read file ${file}: ${error}`);
      return '// File content unavailable';
    }
  }

  /**
   * Fallback plan when AI is unavailable
   */
  private generateFallbackPlan(debtItem: DebtItem): RemediationPlan {
    const plans: Record<string, RemediationPlan> = {
      GOD_FILE: {
        proposedBy: 'manual',
        plan: 'Extract related functionality into separate modules (Service Objects, Repositories)',
        estimatedEffort: '16h',
        tests: [`${debtItem.file}.spec.ts`],
        implementationSteps: [
          'Analyze dependencies and identify logical boundaries',
          'Write integration tests for current behavior',
          'Extract first cohesive module',
          'Verify tests pass',
          'Repeat until file is < 500 lines',
        ],
      },
      N_PLUS_ONE: {
        proposedBy: 'manual',
        plan: 'Move query outside loop and use bulk fetch with relations',
        estimatedEffort: '2h',
        tests: [`${debtItem.file}.spec.ts`],
        implementationSteps: [
          'Write test demonstrating N+1 behavior',
          'Refactor to use single query with JOIN or eager loading',
          'Verify performance improvement with profiler',
          'Ensure all tests pass',
        ],
      },
      HIGH_COMPLEXITY: {
        proposedBy: 'manual',
        plan: 'Extract nested logic into smaller, testable functions',
        estimatedEffort: '4h',
        tests: [`${debtItem.file}.spec.ts`],
        implementationSteps: [
          'Write tests for current function behavior',
          'Identify independent logic blocks',
          'Extract each block into pure function',
          'Verify complexity reduced below 15',
        ],
      },
    };

    return (
      plans[debtItem.description.split(':')[0]] || {
        proposedBy: 'manual',
        plan: 'Review with team and create detailed remediation plan',
        estimatedEffort: '8h',
        tests: [`${debtItem.file}.spec.ts`],
        implementationSteps: [
          'Analyze root cause',
          'Write comprehensive tests',
          'Implement fix',
          'Code review',
        ],
      }
    );
  }

  /**
   * Batch generate plans
   */
  async generatePlansForBatch(debtItems: DebtItem[]): Promise<Map<string, RemediationPlan>> {
    logger.info(`Generating remediation plans for ${debtItems.length} items...`);
    const plans = new Map<string, RemediationPlan>();

    for (const item of debtItems) {
      try {
        const plan = await this.generatePlan(item);
        if (plan) {
          plans.set(item.fingerprint, plan);
        }
      } catch (error) {
        logger.error(`Failed to generate plan for ${item.fingerprint}: ${error}`);
      }
    }

    logger.info(`Generated ${plans.size} remediation plans`);
    return plans;
  }
}
