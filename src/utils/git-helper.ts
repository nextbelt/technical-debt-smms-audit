/**
 * Utility: Git Helper
 * Calculate churn scores and track file modifications
 */

import simpleGit, { SimpleGit } from 'simple-git';
import { Logger } from './logger';

const logger = new Logger('GitHelper');
const git: SimpleGit = simpleGit();

/**
 * Calculate churn score for a file (0-100)
 * Based on: commit frequency, recency, and lines changed
 */
export async function calculateChurnScore(filePath: string): Promise<number> {
  try {
    const log = await git.log({ file: filePath, maxCount: 100 });

    if (log.total === 0) {
      return 0;
    }

    // Frequency component (0-50)
    const frequencyScore = Math.min(50, (log.total / 10) * 50);

    // Recency component (0-50)
    const latestCommit = new Date(log.latest?.date || Date.now());
    const daysSinceLastCommit = (Date.now() - latestCommit.getTime()) / (1000 * 60 * 60 * 24);
    const recencyScore = Math.max(0, 50 - daysSinceLastCommit);

    return Math.round(frequencyScore + recencyScore);
  } catch (error) {
    logger.warn(`Failed to calculate churn for ${filePath}: ${error}`);
    return 0;
  }
}

/**
 * Get files changed in current branch vs main
 */
export async function getChangedFiles(): Promise<string[]> {
  try {
    const diff = await git.diff(['--name-only', 'main...HEAD']);
    return diff.split('\n').filter((line) => line.trim() !== '');
  } catch (error) {
    logger.warn(`Failed to get changed files: ${error}`);
    return [];
  }
}

/**
 * Get commit count for a file
 */
export async function getCommitCount(filePath: string): Promise<number> {
  try {
    const log = await git.log({ file: filePath });
    return log.total;
  } catch (error) {
    logger.warn(`Failed to get commit count for ${filePath}: ${error}`);
    return 0;
  }
}

/**
 * Get last modified date for a file
 */
export async function getLastModified(filePath: string): Promise<string> {
  try {
    const log = await git.log({ file: filePath, maxCount: 1 });
    return log.latest?.date || new Date().toISOString();
  } catch (error) {
    logger.warn(`Failed to get last modified date for ${filePath}: ${error}`);
    return new Date().toISOString();
  }
}

/**
 * Check if repository is clean
 */
export async function isClean(): Promise<boolean> {
  try {
    const status = await git.status();
    return status.isClean();
  } catch (error) {
    logger.warn(`Failed to check git status: ${error}`);
    return false;
  }
}
