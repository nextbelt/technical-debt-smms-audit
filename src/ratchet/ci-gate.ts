#!/usr/bin/env node
/**
 * CI Gate Script - The Gatekeeper
 * Run this in CI/CD pipelines to enforce the Ratchet
 */

import { Ratchet } from './index';
import { DebtRegistry } from '../registry';
import { Logger } from '../utils/logger';

const logger = new Logger('CI-Gate');

async function main(): Promise<void> {
  logger.info('🚀 Starting CI/CD Gatekeeper checks...');

  try {
    const registry = new DebtRegistry();
    const ratchet = new Ratchet(registry);

    const result = await ratchet.check();

    // Generate report
    const report = ratchet.generateReport(result);
    console.log('\n' + report);

    // Update baseline if passed and improvements detected
    if (result.passed && result.improvements.length > 0) {
      ratchet.updateBaseline(result.metrics.current);
      logger.info('✨ Baseline updated with improvements');
    }

    // Exit with appropriate code
    process.exit(result.passed ? 0 : 1);
  } catch (error) {
    logger.error(`Gatekeeper failed: ${error}`);
    process.exit(1);
  }
}

main();
