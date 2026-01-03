/**
 * Utility: Coverage Helper
 * Parse coverage reports from Istanbul (JS/TS) and coverage.py (Python)
 * Provides function-level and file-level coverage metrics
 */

import { readFileSync, existsSync } from 'fs';
import { CoverageMetrics } from '../types';
import { Logger } from './logger';
import * as path from 'path';
import { glob } from 'glob';

const logger = new Logger('CoverageHelper');

// ═══════════════════════════════════════════════════════════════
// INTERFACES
// ═══════════════════════════════════════════════════════════════

export interface FileCoverage {
  file: string;
  lineCoverage: number;      // 0-100
  branchCoverage: number;    // 0-100
  functionCoverage: number;  // 0-100
  uncoveredLines: number[];
  uncoveredBranches: number[];
}

export interface FunctionCoverage {
  file: string;
  functionName: string;
  startLine: number;
  endLine: number;
  covered: boolean;
  hitCount: number;
}

export interface CoverageReport {
  type: 'istanbul' | 'coverage.py' | 'lcov' | 'unknown';
  timestamp: string;
  files: Map<string, FileCoverage>;
  functions: Map<string, FunctionCoverage[]>;  // key: normalized file path
}

// Cache for coverage data (expensive to parse)
let coverageCache: CoverageReport | null = null;
let coverageCacheTime = 0;
const COVERAGE_CACHE_TTL = 10 * 60 * 1000; // 10 minutes

// ═══════════════════════════════════════════════════════════════
// COVERAGE DISCOVERY
// ═══════════════════════════════════════════════════════════════

/**
 * Find coverage report files in a project
 */
export async function findCoverageReports(projectPath: string): Promise<string[]> {
  const patterns = [
    '**/coverage/coverage-final.json',   // Istanbul default
    '**/coverage.json',                   // Common name
    '**/.coverage',                       // coverage.py default
    '**/coverage.xml',                    // Cobertura format
    '**/lcov.info',                       // LCOV format
    '**/coverage/lcov.info',
  ];

  const found: string[] = [];
  
  for (const pattern of patterns) {
    try {
      const matches = await glob(pattern, { 
        cwd: projectPath,
        ignore: ['**/node_modules/**', '**/.git/**'],
        absolute: true
      });
      found.push(...matches);
    } catch {
      // Pattern didn't match, continue
    }
  }

  return found;
}

/**
 * Load and parse coverage report for a project
 */
export async function loadCoverageReport(projectPath: string): Promise<CoverageReport | null> {
  // Check cache
  if (coverageCache && (Date.now() - coverageCacheTime) < COVERAGE_CACHE_TTL) {
    logger.debug('Using cached coverage report');
    return coverageCache;
  }

  const reportPaths = await findCoverageReports(projectPath);
  
  if (reportPaths.length === 0) {
    logger.debug('No coverage reports found');
    return null;
  }

  // Prefer Istanbul JSON, then LCOV, then coverage.py
  const istanbulPath = reportPaths.find(p => p.endsWith('.json') && !p.includes('coverage-summary'));
  const lcovPath = reportPaths.find(p => p.endsWith('lcov.info'));
  const coveragePyPath = reportPaths.find(p => p.endsWith('.coverage'));

  let report: CoverageReport | null = null;

  if (istanbulPath) {
    report = parseIstanbulReport(istanbulPath);
  } else if (lcovPath) {
    report = parseLcovReport(lcovPath);
  } else if (coveragePyPath) {
    report = parseCoveragePyReport(coveragePyPath, projectPath);
  }

  if (report) {
    coverageCache = report;
    coverageCacheTime = Date.now();
    logger.info(`Loaded ${report.type} coverage: ${report.files.size} files`);
  }

  return report;
}

// ═══════════════════════════════════════════════════════════════
// ISTANBUL PARSER (JavaScript/TypeScript)
// ═══════════════════════════════════════════════════════════════

interface IstanbulEntry {
  path: string;
  statementMap: Record<string, { start: { line: number }; end: { line: number } }>;
  fnMap: Record<string, { name: string; decl: { start: { line: number }; end: { line: number } }; loc: { start: { line: number }; end: { line: number } } }>;
  branchMap: Record<string, { locations: Array<{ start: { line: number } }> }>;
  s: Record<string, number>;
  f: Record<string, number>;
  b: Record<string, number[]>;
}

function parseIstanbulReport(reportPath: string): CoverageReport | null {
  try {
    const content = readFileSync(reportPath, 'utf-8');
    const data: Record<string, IstanbulEntry> = JSON.parse(content);

    const report: CoverageReport = {
      type: 'istanbul',
      timestamp: new Date().toISOString(),
      files: new Map(),
      functions: new Map(),
    };

    for (const [filePath, entry] of Object.entries(data)) {
      const normalizedPath = path.normalize(filePath).toLowerCase();
      
      // Calculate line coverage
      const totalStatements = Object.keys(entry.s).length;
      const coveredStatements = Object.values(entry.s).filter(v => v > 0).length;
      const lineCoverage = totalStatements > 0 ? (coveredStatements / totalStatements) * 100 : 100;

      // Calculate branch coverage
      const branchHits = Object.values(entry.b).flat();
      const totalBranches = branchHits.length;
      const coveredBranches = branchHits.filter(v => v > 0).length;
      const branchCoverage = totalBranches > 0 ? (coveredBranches / totalBranches) * 100 : 100;

      // Calculate function coverage
      const totalFunctions = Object.keys(entry.f).length;
      const coveredFunctions = Object.values(entry.f).filter(v => v > 0).length;
      const functionCoverage = totalFunctions > 0 ? (coveredFunctions / totalFunctions) * 100 : 100;

      // Find uncovered lines
      const uncoveredLines: number[] = [];
      for (const [id, hits] of Object.entries(entry.s)) {
        if (hits === 0 && entry.statementMap[id]) {
          uncoveredLines.push(entry.statementMap[id].start.line);
        }
      }

      // Find uncovered branches
      const uncoveredBranchLines: number[] = [];
      for (const [id, hits] of Object.entries(entry.b)) {
        if (hits.some(h => h === 0) && entry.branchMap[id]) {
          for (const loc of entry.branchMap[id].locations) {
            uncoveredBranchLines.push(loc.start.line);
          }
        }
      }

      report.files.set(normalizedPath, {
        file: filePath,
        lineCoverage: Math.round(lineCoverage),
        branchCoverage: Math.round(branchCoverage),
        functionCoverage: Math.round(functionCoverage),
        uncoveredLines: [...new Set(uncoveredLines)].sort((a, b) => a - b),
        uncoveredBranches: [...new Set(uncoveredBranchLines)].sort((a, b) => a - b),
      });

      // Extract function-level coverage
      const functions: FunctionCoverage[] = [];
      for (const [id, fnData] of Object.entries(entry.fnMap)) {
        functions.push({
          file: filePath,
          functionName: fnData.name,
          startLine: fnData.loc.start.line,
          endLine: fnData.loc.end.line,
          covered: entry.f[id] > 0,
          hitCount: entry.f[id],
        });
      }
      report.functions.set(normalizedPath, functions);
    }

    return report;
  } catch (error) {
    logger.error(`Failed to parse Istanbul report: ${error}`);
    return null;
  }
}

// ═══════════════════════════════════════════════════════════════
// LCOV PARSER
// ═══════════════════════════════════════════════════════════════

function parseLcovReport(reportPath: string): CoverageReport | null {
  try {
    const content = readFileSync(reportPath, 'utf-8');
    const lines = content.split('\n');

    const report: CoverageReport = {
      type: 'lcov',
      timestamp: new Date().toISOString(),
      files: new Map(),
      functions: new Map(),
    };

    let currentFile = '';
    let lineHits: Record<number, number> = {};
    let branchHits: Record<number, number[]> = {};
    let fnHits: Record<string, { line: number; hits: number }> = {};

    for (const line of lines) {
      if (line.startsWith('SF:')) {
        currentFile = line.slice(3);
        lineHits = {};
        branchHits = {};
        fnHits = {};
      } else if (line.startsWith('DA:')) {
        const [lineNum, hits] = line.slice(3).split(',').map(Number);
        lineHits[lineNum] = hits;
      } else if (line.startsWith('BRDA:')) {
        const parts = line.slice(5).split(',');
        const lineNum = parseInt(parts[0], 10);
        const hits = parseInt(parts[3], 10);
        if (!branchHits[lineNum]) branchHits[lineNum] = [];
        branchHits[lineNum].push(hits);
      } else if (line.startsWith('FN:')) {
        const [lineNum, name] = line.slice(3).split(',');
        fnHits[name] = { line: parseInt(lineNum, 10), hits: 0 };
      } else if (line.startsWith('FNDA:')) {
        const [hits, name] = line.slice(5).split(',');
        if (fnHits[name]) fnHits[name].hits = parseInt(hits, 10);
      } else if (line === 'end_of_record' && currentFile) {
        const normalizedPath = path.normalize(currentFile).toLowerCase();
        
        const totalLines = Object.keys(lineHits).length;
        const coveredLines = Object.values(lineHits).filter(v => v > 0).length;
        const lineCoverage = totalLines > 0 ? (coveredLines / totalLines) * 100 : 100;

        const allBranches = Object.values(branchHits).flat();
        const totalBranches = allBranches.length;
        const coveredBranches = allBranches.filter(v => v > 0).length;
        const branchCoverage = totalBranches > 0 ? (coveredBranches / totalBranches) * 100 : 100;

        const totalFunctions = Object.keys(fnHits).length;
        const coveredFunctions = Object.values(fnHits).filter(v => v.hits > 0).length;
        const functionCoverage = totalFunctions > 0 ? (coveredFunctions / totalFunctions) * 100 : 100;

        const uncoveredLinesArr = Object.entries(lineHits)
          .filter(([_, hits]) => hits === 0)
          .map(([l]) => parseInt(l, 10));

        const uncoveredBranchLinesArr = Object.entries(branchHits)
          .filter(([_, hits]) => hits.some(h => h === 0))
          .map(([l]) => parseInt(l, 10));

        report.files.set(normalizedPath, {
          file: currentFile,
          lineCoverage: Math.round(lineCoverage),
          branchCoverage: Math.round(branchCoverage),
          functionCoverage: Math.round(functionCoverage),
          uncoveredLines: uncoveredLinesArr,
          uncoveredBranches: uncoveredBranchLinesArr,
        });

        const functions: FunctionCoverage[] = Object.entries(fnHits).map(([name, data]) => ({
          file: currentFile,
          functionName: name,
          startLine: data.line,
          endLine: data.line, // LCOV doesn't provide end line
          covered: data.hits > 0,
          hitCount: data.hits,
        }));
        report.functions.set(normalizedPath, functions);
      }
    }

    return report;
  } catch (error) {
    logger.error(`Failed to parse LCOV report: ${error}`);
    return null;
  }
}

// ═══════════════════════════════════════════════════════════════
// COVERAGE.PY PARSER (Python)
// ═══════════════════════════════════════════════════════════════

function parseCoveragePyReport(coveragePath: string, projectPath: string): CoverageReport | null {
  // coverage.py .coverage file is SQLite, which is complex to parse
  // Look for the JSON export instead (coverage json)
  const jsonPath = path.join(path.dirname(coveragePath), 'coverage.json');
  
  if (!existsSync(jsonPath)) {
    // Try to find coverage.json elsewhere
    const altPath = path.join(projectPath, 'coverage.json');
    if (existsSync(altPath)) {
      return parseCoveragePyJsonReport(altPath);
    }
    
    logger.warn('coverage.py SQLite format not supported. Run: coverage json');
    return null;
  }

  return parseCoveragePyJsonReport(jsonPath);
}

interface CoveragePyJson {
  files: Record<string, {
    executed_lines: number[];
    missing_lines: number[];
    excluded_lines: number[];
    summary: {
      covered_lines: number;
      num_statements: number;
      percent_covered: number;
      missing_branches: number;
      num_branches: number;
      percent_covered_display: string;
    };
  }>;
}

function parseCoveragePyJsonReport(jsonPath: string): CoverageReport | null {
  try {
    const content = readFileSync(jsonPath, 'utf-8');
    const data: CoveragePyJson = JSON.parse(content);

    const report: CoverageReport = {
      type: 'coverage.py',
      timestamp: new Date().toISOString(),
      files: new Map(),
      functions: new Map(),
    };

    for (const [filePath, fileData] of Object.entries(data.files)) {
      const normalizedPath = path.normalize(filePath).toLowerCase();
      
      const lineCoverage = fileData.summary.percent_covered;
      
      // Branch coverage from summary
      const totalBranches = fileData.summary.num_branches || 0;
      const missingBranches = fileData.summary.missing_branches || 0;
      const branchCoverage = totalBranches > 0 
        ? ((totalBranches - missingBranches) / totalBranches) * 100 
        : 100;

      report.files.set(normalizedPath, {
        file: filePath,
        lineCoverage: Math.round(lineCoverage),
        branchCoverage: Math.round(branchCoverage),
        functionCoverage: 0, // coverage.py doesn't provide this in JSON
        uncoveredLines: fileData.missing_lines || [],
        uncoveredBranches: [], // Would need more parsing
      });

      // Note: coverage.py JSON doesn't include function-level data
      report.functions.set(normalizedPath, []);
    }

    return report;
  } catch (error) {
    logger.error(`Failed to parse coverage.py JSON: ${error}`);
    return null;
  }
}

// ═══════════════════════════════════════════════════════════════
// FILE-LEVEL COVERAGE API
// ═══════════════════════════════════════════════════════════════

/**
 * Get coverage for a specific file
 */
export function getFileCoverage(report: CoverageReport, filePath: string): FileCoverage | null {
  const normalizedPath = path.normalize(filePath).toLowerCase();
  
  // Try exact match first
  if (report.files.has(normalizedPath)) {
    return report.files.get(normalizedPath)!;
  }

  // Try matching by basename (for different project roots)
  const basename = path.basename(normalizedPath);
  for (const [key, value] of report.files.entries()) {
    if (key.endsWith(basename)) {
      return value;
    }
  }

  return null;
}

/**
 * Get functions in a file that have zero coverage
 */
export function getUncoveredFunctions(report: CoverageReport, filePath: string): FunctionCoverage[] {
  const normalizedPath = path.normalize(filePath).toLowerCase();
  const functions = report.functions.get(normalizedPath) || [];
  return functions.filter(f => !f.covered);
}

/**
 * Check if a specific line range is covered
 */
export function isRangeCovered(report: CoverageReport, filePath: string, startLine: number, endLine: number): boolean {
  const coverage = getFileCoverage(report, filePath);
  if (!coverage) return true; // Assume covered if no data

  const uncoveredInRange = coverage.uncoveredLines.filter(
    line => line >= startLine && line <= endLine
  );

  return uncoveredInRange.length === 0;
}

/**
 * Clear coverage cache
 */
export function clearCoverageCache(): void {
  coverageCache = null;
  coverageCacheTime = 0;
}

// ═══════════════════════════════════════════════════════════════
// LEGACY API (for backward compatibility)
// ═══════════════════════════════════════════════════════════════

/**
 * Get coverage metrics from coverage-summary.json (legacy)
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
