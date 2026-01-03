/**
 * Utility: Git Helper
 * Calculate churn scores and track file modifications
 * 
 * IMPORTANT: This helper dynamically detects the git repository for each file,
 * allowing TDCS to scan codebases in different repositories.
 */

import simpleGit, { SimpleGit } from 'simple-git';
import { Logger } from './logger';
import * as path from 'path';
import * as fs from 'fs';

const logger = new Logger('GitHelper');

// Cache git instances per repository to avoid re-initialization
const gitCache: Map<string, SimpleGit> = new Map();

// CHURN CACHE: Avoids repeated git.log calls during a single scan
// Key: normalized file path, Value: { score, timestamp }
const churnCache: Map<string, { score: number; timestamp: number }> = new Map();
const CHURN_CACHE_TTL = 5 * 60 * 1000; // 5 minutes (covers a full scan)

/**
 * Find the git repository root for a given file path
 * Walks up the directory tree looking for .git folder
 */
function findGitRoot(filePath: string): string | null {
  let currentDir = path.dirname(filePath);
  const root = path.parse(currentDir).root;

  while (currentDir !== root) {
    const gitDir = path.join(currentDir, '.git');
    if (fs.existsSync(gitDir)) {
      return currentDir;
    }
    currentDir = path.dirname(currentDir);
  }

  return null;
}

/**
 * Get or create a git instance for the repository containing the file
 */
function getGitForFile(filePath: string): SimpleGit | null {
  const repoRoot = findGitRoot(filePath);
  
  if (!repoRoot) {
    logger.debug(`No git repository found for ${filePath}`);
    return null;
  }

  // Check cache
  if (gitCache.has(repoRoot)) {
    return gitCache.get(repoRoot)!;
  }

  // Create new git instance for this repo
  const git = simpleGit(repoRoot);
  gitCache.set(repoRoot, git);
  logger.debug(`Initialized git for repository: ${repoRoot}`);
  
  return git;
}

/**
 * Calculate churn score for a file (0-100)
 * Based on: commit frequency, recency, and lines changed (density)
 * 
 * OPTIMIZATION: Uses churnCache to avoid repeated git.log calls during scan
 */
export async function calculateChurnScore(filePath: string): Promise<number> {
  try {
    // Normalize path for cache key
    const normalizedPath = path.normalize(filePath).toLowerCase();
    
    // CHECK CHURN CACHE
    const cached = churnCache.get(normalizedPath);
    if (cached && (Date.now() - cached.timestamp) < CHURN_CACHE_TTL) {
      logger.debug(`Churn cache hit: ${path.basename(filePath)}`);
      return cached.score;
    }

    const git = getGitForFile(filePath);
    
    if (!git) {
      return 0; // File not in a git repository
    }

    // Get relative path from repo root for git commands
    const repoRoot = findGitRoot(filePath);
    const relativePath = repoRoot 
      ? path.relative(repoRoot, filePath).replace(/\\/g, '/')
      : filePath;

    // Get commit log with stats (for line changes)
    const log = await git.log({ 
      file: relativePath, 
      maxCount: 100,
      '--stat': null // Include line change stats
    });

    if (log.total === 0) {
      churnCache.set(normalizedPath, { score: 0, timestamp: Date.now() });
      return 0;
    }

    // Frequency component (0-30) - commit count
    const frequencyScore = Math.min(30, (log.total / 10) * 30);

    // Recency component (0-30) - recent commits = higher churn
    const latestCommit = new Date(log.latest?.date || Date.now());
    const daysSinceLastCommit = (Date.now() - latestCommit.getTime()) / (1000 * 60 * 60 * 24);
    const recencyScore = Math.max(0, 30 - daysSinceLastCommit);

    // DENSITY COMPONENT (0-40) - lines changed per commit
    // A file changed 10 times with 500 lines each is more "churny" than 10×5 lines
    let totalLinesChanged = 0;
    for (const commit of log.all) {
      // Parse diff stat from commit message or stat
      const diffMatch = commit.diff?.changed || 0;
      const insertions = commit.diff?.insertions || 0;
      const deletions = commit.diff?.deletions || 0;
      totalLinesChanged += (diffMatch + insertions + deletions);
    }
    
    // Average lines per commit
    const avgLinesPerCommit = log.total > 0 ? totalLinesChanged / log.total : 0;
    // Score: 0-20 lines = low, 20-100 = medium, 100+ = high
    const densityScore = Math.min(40, avgLinesPerCommit / 2.5);

    const score = Math.round(frequencyScore + recencyScore + densityScore);
    
    // Cache the result
    churnCache.set(normalizedPath, { score, timestamp: Date.now() });
    
    return score;
  } catch (error) {
    // Only log at debug level to avoid flooding logs
    const errorMsg = error instanceof Error ? error.message : String(error);
    logger.debug(`Churn calculation failed for ${filePath}: ${errorMsg}`);
    return 0;
  }
}

/**
 * Get files changed in current branch vs main (for a specific repo)
 */
export async function getChangedFiles(repoPath?: string): Promise<string[]> {
  try {
    const git = repoPath ? simpleGit(repoPath) : simpleGit();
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
    const git = getGitForFile(filePath);
    
    if (!git) {
      return 0;
    }

    const repoRoot = findGitRoot(filePath);
    const relativePath = repoRoot 
      ? path.relative(repoRoot, filePath).replace(/\\/g, '/')
      : filePath;

    const log = await git.log({ file: relativePath });
    return log.total;
  } catch (error) {
    logger.debug(`Failed to get commit count for ${filePath}: ${error}`);
    return 0;
  }
}

/**
 * Get last modified date for a file
 */
export async function getLastModified(filePath: string): Promise<string> {
  try {
    const git = getGitForFile(filePath);
    
    if (!git) {
      return new Date().toISOString();
    }

    const repoRoot = findGitRoot(filePath);
    const relativePath = repoRoot 
      ? path.relative(repoRoot, filePath).replace(/\\/g, '/')
      : filePath;

    const log = await git.log({ file: relativePath, maxCount: 1 });
    return log.latest?.date || new Date().toISOString();
  } catch (error) {
    logger.debug(`Failed to get last modified date for ${filePath}: ${error}`);
    return new Date().toISOString();
  }
}

/**
 * Check if repository is clean (for a specific repo path)
 */
export async function isClean(repoPath?: string): Promise<boolean> {
  try {
    const git = repoPath ? simpleGit(repoPath) : simpleGit();
    const status = await git.status();
    return status.isClean();
  } catch (error) {
    logger.warn(`Failed to check git status: ${error}`);
    return false;
  }
}

/**
 * Clear the git cache (useful for testing or when switching contexts)
 */
export function clearGitCache(): void {
  gitCache.clear();
  churnCache.clear();
  logger.debug('Git and churn caches cleared');
}

/**
 * Clear only the churn cache (useful between scans)
 */
export function clearChurnCache(): void {
  churnCache.clear();
  logger.debug('Churn cache cleared');
}

/**
 * Get churn cache stats (for debugging/monitoring)
 */
export function getChurnCacheStats(): { size: number; hitRate: string } {
  return {
    size: churnCache.size,
    hitRate: 'N/A' // Would need counters for actual hit rate
  };
}
