/**
 * Utility: Coverage Helper
 * Parse and calculate coverage metrics from Jest/Istanbul
 */

import { readFileSync, existsSync } from 'fs';
import { CoverageMetrics } from '@types/index';
import { Logger } from './logger';

const logger = new Logger('CoverageHelper');

/**
 * Get coverage metrics from coverage-summary.json
 */
export async function getCoverageMetrics(): Promise<CoverageMetrics> {
  const coveragePath = './coverage/coverage-summary.json';

  if (!existsSync(coveragePath)) {
    logger.warn('No coverage report found, returning zeros');
    return { lines: 0, statements: 0, functions: 0, branches: 0 };
  }

  try {
    const data = readFileSync(coveragePath, 'utf-8');
    const coverage = JSON.parse(data);

    const total = coverage.total;

    return {
      lines: total.lines.pct,
      statements: total.statements.pct,
      functions: total.functions.pct,
      branches: total.branches.pct,
    };
  } catch (error) {
    logger.error(`Failed to parse coverage: ${error}`);
    return { lines: 0, statements: 0, functions: 0, branches: 0 };
  }
}

/**
 * Calculate coverage delta
 */
export function calculateCoverageDelta(
  baseline: CoverageMetrics,
  current: CoverageMetrics
): CoverageMetrics {
  return {
    lines: current.lines - baseline.lines,
    statements: current.statements - baseline.statements,
    functions: current.functions - baseline.functions,
    branches: current.branches - baseline.branches,
  };
}

/**
 * Check if coverage meets threshold
 */
export function meetsCoverageThreshold(
  coverage: CoverageMetrics,
  threshold: CoverageMetrics
): boolean {
  return (
    coverage.lines >= threshold.lines &&
    coverage.statements >= threshold.statements &&
    coverage.functions >= threshold.functions &&
    coverage.branches >= threshold.branches
  );
}
