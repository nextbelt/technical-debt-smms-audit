/**
 * HTML Report Generator v2.0 - High-Resolution Debt Radar
 * Generates a standalone, interactive HTML dashboard for technical debt visualization
 * 
 * Features:
 * - Executive Summary with key metrics
 * - Chart.js visualizations for trends with bi-directional filtering
 * - Hotspot Quadrant (Churn vs Debt Density scatter plot)
 * - Interactive Debt Explorer with RegEx search and virtual scrolling
 * - Action Sidebar with Quick Fix and SOC 2 waiver status
 * - Ratchet Line overlay on trend charts
 * - Debt Themes grouping (Data Integrity, Security Perimeter, Operational Risk)
 * - Audit-ready formatting with copy-to-clipboard remediation commands
 */

import { DebtRegistry } from '../registry';
import { DebtItem, DebtType, BaselineMetrics } from '../types';
import { readFileSync, existsSync } from 'fs';
import * as path from 'path';

interface TrendData {
  labels: string[];
  coverage: number[];
  debtCount: number[];
}

interface HotspotQuadrant {
  file: string;
  debtCount: number;
  churnScore: number;
  debtDensity: number;  // Debt per 100 lines
  linesOfCode: number;
  quadrant: 'critical' | 'refactor' | 'monitor' | 'stable';
  dependencyRisk?: 'systemic' | 'hub' | 'leaf';  // Radius of Blast classification (optional)
  importedByCount?: number;  // Number of files that import this file (optional)
}

interface RefactorMission {
  id: string;
  title: string;
  directory: string;
  subtype: string;
  items: DebtItem[];
  estimatedEffort: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  impactScore: number;  // Combined debt count * avg churn
}

interface DriftAnalysis {
  fingerprint: string;
  isLegacy: boolean;  // >30 days old
  isFresh: boolean;   // New since last baseline
  daysSinceIntroduction: number;
}

// Debt Theme categories for advanced grouping
const DEBT_THEMES = {
  DATA_INTEGRITY: {
    name: 'Data Integrity',
    icon: '📐',
    color: '#7B5EA7',
    subtypes: ['CASING_VIOLATION', 'VOCABULARY_DEBT', 'MISSING_PLURALIZATION', 'ORPHANED_FOREIGN_KEY', 'INCONSISTENT_SCHEMA', 'TRUNCATED_NAME']
  },
  SECURITY_PERIMETER: {
    name: 'Security Perimeter',
    icon: '🔐',
    color: '#9B2C2C',
    subtypes: ['SQL_INJECTION', 'HARDCODED_SECRET', 'XSS_RISK', 'SHELL_INJECTION', 'DANGEROUS_EVAL', 'WEAK_CRYPTO', 'PATH_TRAVERSAL']
  },
  OPERATIONAL_RISK: {
    name: 'Operational Risk',
    icon: '⚡',
    color: '#C65D3B',
    subtypes: ['N_PLUS_ONE', 'N+1_QUERY', 'SYNC_IN_ASYNC', 'MEMORY_LEAK', 'UNBOUNDED_QUERY', 'MIDDLEWARE_DB']
  },
  CODE_QUALITY: {
    name: 'Code Quality',
    icon: '🧩',
    color: '#B5830B',
    subtypes: ['COGNITIVE_COMPLEXITY', 'GOD_FUNCTION', 'GOD_FILE', 'HOOK_OVERLOAD']
  },
  TESTING: {
    name: 'Testing',
    icon: '🧪',
    color: '#0D4F4F',
    subtypes: ['LOW_COVERAGE', 'UNTESTED', 'MISSING_TEST', 'HARD_DEPENDENCY']
  },
  DOCUMENTATION: {
    name: 'Documentation',
    icon: '📝',
    color: '#5C5C5C',
    subtypes: ['MISSING_JSDOC', 'MISSING_DOCSTRING', 'MAGIC_NUMBER', 'MISSING_DOCS']
  }
};

// Schema-related smell subtypes for special highlighting
const SCHEMA_SUBTYPES = DEBT_THEMES.DATA_INTEGRITY.subtypes;

// Security-related subtypes
const SECURITY_SUBTYPES = DEBT_THEMES.SECURITY_PERIMETER.subtypes;

// Performance-related subtypes
const PERFORMANCE_SUBTYPES = DEBT_THEMES.OPERATIONAL_RISK.subtypes;

export class HTMLReportGenerator {
  private registry: DebtRegistry;
  private baselinePath: string;
  private workspaceRoot: string;

  constructor(registry: DebtRegistry, baselinePath: string = './baseline.json', workspaceRoot: string = process.cwd()) {
    this.registry = registry;
    this.baselinePath = baselinePath;
    this.workspaceRoot = workspaceRoot;
  }

  /**
   * ============================================
   * RADIUS OF BLAST - Dependency Analysis
   * ============================================
   * Analyzes import statements to determine if a file is a "Dependency Hub"
   */
  private analyzeImportDependencies(files: string[]): Map<string, number> {
    const importCounts = new Map<string, number>();
    
    // Initialize all files with 0 imports
    for (const file of files) {
      importCounts.set(file, 0);
    }

    // Scan all files for import statements
    for (const file of files) {
      try {
        const fullPath = path.isAbsolute(file) ? file : path.join(this.workspaceRoot, file);
        if (!existsSync(fullPath)) continue;
        
        const content = readFileSync(fullPath, 'utf-8');
        
        // Match import patterns for TS/JS and Python
        const importPatterns = [
          /import\s+.*?from\s+['"](.+?)['"]/g,           // ES6 imports
          /import\s+['"](.+?)['"]/g,                      // Side-effect imports
          /require\s*\(\s*['"](.+?)['"]\s*\)/g,           // CommonJS requires
          /from\s+(\S+)\s+import/g,                       // Python imports
        ];

        for (const pattern of importPatterns) {
          let match;
          while ((match = pattern.exec(content)) !== null) {
            const importPath = match[1];
            
            // Resolve relative imports to find the target file
            if (importPath.startsWith('.')) {
              const resolvedPath = this.resolveImportPath(file, importPath);
              if (resolvedPath && importCounts.has(resolvedPath)) {
                importCounts.set(resolvedPath, (importCounts.get(resolvedPath) || 0) + 1);
              }
            }
          }
        }
      } catch {
        // File read error, skip
      }
    }

    return importCounts;
  }

  /**
   * Resolve relative import path to actual file path
   */
  private resolveImportPath(fromFile: string, importPath: string): string | null {
    try {
      const fromDir = path.dirname(fromFile);
      let resolved = path.resolve(fromDir, importPath);
      
      // Try common extensions
      const extensions = ['.ts', '.tsx', '.js', '.jsx', '.py', '/index.ts', '/index.tsx', '/index.js'];
      for (const ext of extensions) {
        const withExt = resolved + ext;
        if (existsSync(withExt)) {
          return withExt;
        }
      }
      
      // Check if it's already a complete path
      if (existsSync(resolved)) {
        return resolved;
      }
    } catch {
      // Resolution failed
    }
    return null;
  }

  /**
   * Classify dependency risk based on import count
   */
  private classifyDependencyRisk(importedByCount: number, debtCount: number): 'systemic' | 'hub' | 'leaf' {
    // Systemic Risk: High imports + High debt (Code Cancer at Scale)
    if (importedByCount >= 20 && debtCount >= 5) return 'systemic';
    // Hub: Many imports but manageable debt
    if (importedByCount >= 10) return 'hub';
    // Leaf: Low imports, isolated
    return 'leaf';
  }

  /**
   * ============================================
   * TEMPORAL DRIFT DETECTION
   * ============================================
   * Compares fingerprints against baseline to detect Legacy vs Fresh debt
   */
  private analyzeDrift(items: DebtItem[], baseline: BaselineMetrics | null): Map<string, DriftAnalysis> {
    const driftMap = new Map<string, DriftAnalysis>();
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    // Get baseline fingerprints (items that existed at last baseline)
    const baselineFingerprints = new Set<string>();
    if (baseline && (baseline as BaselineMetrics & { fingerprints?: string[] }).fingerprints) {
      for (const fp of (baseline as BaselineMetrics & { fingerprints?: string[] }).fingerprints!) {
        baselineFingerprints.add(fp);
      }
    }
    
    for (const item of items) {
      const identifiedAt = item.identifiedAt ? new Date(item.identifiedAt) : now;
      const daysSinceIntroduction = Math.floor((now.getTime() - identifiedAt.getTime()) / (1000 * 60 * 60 * 24));
      
      // Legacy: Identified more than 30 days ago
      const isLegacy = identifiedAt < thirtyDaysAgo;
      
      // Fresh: Not in baseline (new since last snapshot)
      const isFresh = baselineFingerprints.size > 0 && !baselineFingerprints.has(item.fingerprint);
      
      driftMap.set(item.fingerprint, {
        fingerprint: item.fingerprint,
        isLegacy,
        isFresh,
        daysSinceIntroduction: Math.max(0, daysSinceIntroduction)
      });
    }
    
    return driftMap;
  }

  /**
   * Calculate Debt Velocity: Rate of new debt vs resolved debt
   */
  private calculateDebtVelocity(items: DebtItem[], driftMap: Map<string, DriftAnalysis>): { 
    newDebtRate: number; 
    resolvedRate: number; 
    velocity: number;
    trend: 'improving' | 'stable' | 'degrading';
  } {
    const freshItems = items.filter(i => driftMap.get(i.fingerprint)?.isFresh);
    // Count resolved items (we can't track when they were resolved without additional metadata)
    const resolvedItems = items.filter(i => i.status === 'RESOLVED');
    
    const newDebtRate = freshItems.length;
    // Estimate resolved rate as 10% of total resolved (since we don't have timestamps)
    const resolvedRate = Math.ceil(resolvedItems.length * 0.1);
    const velocity = resolvedRate - newDebtRate;  // Positive = improving
    
    const trend = velocity > 5 ? 'improving' : velocity < -5 ? 'degrading' : 'stable';
    
    return { newDebtRate, resolvedRate, velocity, trend };
  }

  /**
   * ============================================
   * REFACTOR MISSIONS - Batch Fix Grouping
   * ============================================
   * Groups issues by subtype+directory into actionable missions
   */
  private generateRefactorMissions(items: DebtItem[]): RefactorMission[] {
    const missionMap = new Map<string, RefactorMission>();
    
    // Only consider active (non-resolved) items
    const activeItems = items.filter(i => i.status !== 'RESOLVED');
    
    for (const item of activeItems) {
      const subtype = this.extractSubtype(item);
      // Extract directory (2 levels deep from file path)
      const pathParts = item.file.replace(/\\/g, '/').split('/');
      const dirIndex = pathParts.findIndex(p => 
        ['src', 'frontend', 'backend', 'admin', 'mobile', 'scripts'].includes(p)
      );
      const directory = dirIndex >= 0 
        ? pathParts.slice(dirIndex, dirIndex + 3).join('/') 
        : pathParts.slice(-3, -1).join('/');
      
      const missionKey = `${subtype}::${directory}`;
      
      if (!missionMap.has(missionKey)) {
        missionMap.set(missionKey, {
          id: `mission-${missionMap.size + 1}`,
          title: this.generateMissionTitle(subtype, directory),
          directory,
          subtype,
          items: [],
          estimatedEffort: '',
          priority: 'low',
          impactScore: 0
        });
      }
      
      missionMap.get(missionKey)!.items.push(item);
    }
    
    // Calculate priority and effort for each mission
    const missions = Array.from(missionMap.values())
      .filter(m => m.items.length >= 3)  // Only missions with 3+ items
      .map(mission => {
        const avgChurn = mission.items.reduce((sum, i) => sum + (i.churnScore || 0), 0) / mission.items.length;
        mission.impactScore = mission.items.length * (avgChurn / 10);
        
        // Estimate effort based on item count and complexity
        const hours = Math.ceil(mission.items.length * 0.25);  // ~15 min per item
        mission.estimatedEffort = hours <= 2 ? `${hours}h` : hours <= 8 ? `${hours}h (~1d)` : `${Math.ceil(hours/8)}d`;
        
        // Priority based on impact score and critical count
        const criticalCount = mission.items.filter(i => i.severity === 'CRITICAL').length;
        if (criticalCount > 0 || mission.impactScore > 50) mission.priority = 'critical';
        else if (mission.impactScore > 20) mission.priority = 'high';
        else if (mission.impactScore > 10) mission.priority = 'medium';
        
        return mission;
      })
      .sort((a, b) => b.impactScore - a.impactScore);
    
    return missions.slice(0, 20);  // Top 20 missions
  }

  /**
   * Generate human-readable mission title
   */
  private generateMissionTitle(subtype: string, directory: string): string {
    const actionMap: Record<string, string> = {
      'CASING_VIOLATION': 'Standardize Naming Conventions in',
      'SQL_INJECTION': 'Secure SQL Queries in',
      'N_PLUS_ONE': 'Optimize N+1 Queries in',
      'XSS_RISK': 'Sanitize XSS Vulnerabilities in',
      'COGNITIVE_COMPLEXITY': 'Reduce Complexity in',
      'GOD_FUNCTION': 'Split Large Functions in',
      'GOD_FILE': 'Modularize Large Files in',
      'MISSING_JSDOC': 'Add Documentation to',
      'MISSING_DOCSTRING': 'Add Docstrings to',
      'LOW_COVERAGE': 'Improve Test Coverage in',
      'MEMORY_LEAK': 'Fix Memory Leaks in',
      'HOOK_OVERLOAD': 'Extract Custom Hooks from',
    };
    
    const action = actionMap[subtype] || `Fix ${subtype.replace(/_/g, ' ')} Issues in`;
    return `${action} ${directory}`;
  }

  /**
   * ============================================
   * CODE PREVIEW - Read code snippet for sidebar
   * ============================================
   */
  private getCodeSnippet(filePath: string, startLine: number, endLine?: number): string | null {
    try {
      const fullPath = path.isAbsolute(filePath) ? filePath : path.join(this.workspaceRoot, filePath);
      if (!existsSync(fullPath)) return null;
      
      const content = readFileSync(fullPath, 'utf-8');
      const lines = content.split('\n');
      
      // Get 5 lines before and after, clamped to file bounds
      const contextBefore = 5;
      const contextAfter = 5;
      const actualStart = Math.max(0, startLine - 1 - contextBefore);
      const actualEnd = Math.min(lines.length, (endLine || startLine) + contextAfter);
      
      const snippetLines = lines.slice(actualStart, actualEnd);
      
      // Add line numbers and highlight the target lines
      return snippetLines.map((line, i) => {
        const lineNum = actualStart + i + 1;
        const isTarget = lineNum >= startLine && lineNum <= (endLine || startLine);
        return { lineNum, line, isTarget };
      }).map(({ lineNum, line, isTarget }) => 
        `${isTarget ? '→' : ' '} ${String(lineNum).padStart(4)} │ ${line}`
      ).join('\n');
    } catch {
      return null;
    }
  }

  /**
   * Prepare code snippets map for embedding in HTML (base64 encoded to avoid escaping issues)
   */
  private prepareCodeSnippetsForEmbedding(items: DebtItem[]): Map<string, string> {
    const snippets = new Map<string, string>();
    
    // Only prepare snippets for first 500 items to avoid huge HTML files
    for (const item of items.slice(0, 500)) {
      const snippet = this.getCodeSnippet(item.file, item.startLine, item.endLine);
      if (snippet) {
        // Base64 encode to avoid escaping issues in HTML
        const encoded = Buffer.from(snippet).toString('base64');
        snippets.set(item.fingerprint, encoded);
      }
    }
    
    return snippets;
  }

  /**
   * Estimate lines of code for a file (for debt density calculation)
   */
  private estimateLinesOfCode(filePath: string): number {
    try {
      const fullPath = path.isAbsolute(filePath) ? filePath : path.join(this.workspaceRoot, filePath);
      if (existsSync(fullPath)) {
        const content = readFileSync(fullPath, 'utf-8');
        return content.split('\n').length;
      }
    } catch {
      // File not accessible, estimate from debt item line numbers
    }
    return 500; // Default estimate
  }

  /**
   * Calculate hotspot quadrant data for scatter plot
   */
  private calculateHotspotQuadrants(items: DebtItem[]): HotspotQuadrant[] {
    const fileDebt = new Map<string, { count: number; totalChurn: number; maxLine: number }>();
    
    for (const item of items) {
      const existing = fileDebt.get(item.file) || { count: 0, totalChurn: 0, maxLine: 0 };
      existing.count++;
      existing.totalChurn += item.churnScore || 0;
      existing.maxLine = Math.max(existing.maxLine, item.endLine || item.startLine || 500);
      fileDebt.set(item.file, existing);
    }

    const hotspots: HotspotQuadrant[] = [];
    for (const [file, data] of fileDebt.entries()) {
      const linesOfCode = Math.max(data.maxLine, this.estimateLinesOfCode(file));
      const debtDensity = (data.count / linesOfCode) * 100; // Debt per 100 lines
      const avgChurn = data.count > 0 ? data.totalChurn / data.count : 0;
      
      // Quadrant classification:
      // High Churn + High Density = CRITICAL (Code Cancer)
      // Low Churn + High Density = REFACTOR (Cold but brittle)
      // High Churn + Low Density = MONITOR (Active but healthy)
      // Low Churn + Low Density = STABLE (Leave alone)
      const highChurn = avgChurn > 50;
      const highDensity = debtDensity > 2; // >2 issues per 100 lines
      
      let quadrant: HotspotQuadrant['quadrant'];
      if (highChurn && highDensity) quadrant = 'critical';
      else if (!highChurn && highDensity) quadrant = 'refactor';
      else if (highChurn && !highDensity) quadrant = 'monitor';
      else quadrant = 'stable';

      hotspots.push({
        file,
        debtCount: data.count,
        churnScore: avgChurn,
        debtDensity,
        linesOfCode,
        quadrant
      });
    }

    // Sort by combined risk score (churn * density)
    return hotspots.sort((a, b) => (b.churnScore * b.debtDensity) - (a.churnScore * a.debtDensity));
  }

  /**
   * Get debt items grouped by theme
   */
  private getDebtByTheme(items: DebtItem[]): Map<string, { theme: typeof DEBT_THEMES[keyof typeof DEBT_THEMES]; items: DebtItem[] }> {
    const themeMap = new Map<string, { theme: typeof DEBT_THEMES[keyof typeof DEBT_THEMES]; items: DebtItem[] }>();
    
    for (const [key, theme] of Object.entries(DEBT_THEMES)) {
      themeMap.set(key, { theme, items: [] });
    }
    
    for (const item of items) {
      const subtype = this.extractSubtype(item);
      for (const [key, theme] of Object.entries(DEBT_THEMES)) {
        if (theme.subtypes.some(s => subtype.includes(s) || item.description.includes(s))) {
          themeMap.get(key)!.items.push(item);
          break;
        }
      }
    }
    
    return themeMap;
  }

  /**
   * Extract subtype from debt item - checks fingerprint, description pattern, and explicit prefix
   */
  private extractSubtype(item: DebtItem): string {
    // Check for explicit prefix in description (e.g., "CASING_VIOLATION: ...")
    const prefixMatch = item.description.match(/^([A-Z_]+):/);
    if (prefixMatch) return prefixMatch[1];

    // Check fingerprint for known subtypes (e.g., "debt-2025-xxx-casing_violation")
    const fp = item.fingerprint.toLowerCase();
    if (fp.includes('casing_violation')) return 'CASING_VIOLATION';
    if (fp.includes('vocabulary_debt')) return 'VOCABULARY_DEBT';
    if (fp.includes('inconsistent_schema')) return 'INCONSISTENT_SCHEMA';
    if (fp.includes('missing_pluralization')) return 'MISSING_PLURALIZATION';
    if (fp.includes('orphaned_foreign_key')) return 'ORPHANED_FOREIGN_KEY';
    if (fp.includes('truncated_name')) return 'TRUNCATED_NAME';
    if (fp.includes('n_plus_one') || fp.includes('n+1')) return 'N_PLUS_ONE';
    if (fp.includes('sql_injection')) return 'SQL_INJECTION';
    if (fp.includes('xss')) return 'XSS_RISK';
    if (fp.includes('path_traversal')) return 'PATH_TRAVERSAL';

    // Pattern-based detection from description
    const desc = item.description.toLowerCase();
    if (desc.includes('sql injection') || desc.includes('parameterized queries')) return 'SQL_INJECTION';
    if (desc.includes('xss') || desc.includes('dangerouslysetinnerhtml')) return 'XSS_RISK';
    if (desc.includes('path traversal')) return 'PATH_TRAVERSAL';
    if (desc.includes('n+1') || desc.includes('n plus one') || desc.includes('query inside loop')) return 'N_PLUS_ONE';
    if (desc.includes('cognitive complexity')) return 'COGNITIVE_COMPLEXITY';
    if (desc.includes('function has') && desc.includes('lines')) return 'GOD_FUNCTION';
    if (desc.includes('file has') && desc.includes('lines')) return 'GOD_FILE';
    if (desc.includes('missing jsdoc') || desc.includes('missing docstring')) return 'MISSING_DOCS';
    if (desc.includes('usestate calls')) return 'HOOK_OVERLOAD';
    if (desc.includes('foreign key references legacy')) return 'ORPHANED_FOREIGN_KEY';
    if (desc.includes('snake_case') || desc.includes('naming convention')) return 'CASING_VIOLATION';
    if (desc.includes('middleware') && desc.includes('db')) return 'MIDDLEWARE_DB';
    if (desc.includes('coverage')) return 'LOW_COVERAGE';

    // Fall back to debt type
    return item.type;
  }

  /**
   * Get subtype statistics from all items
   */
  private getSubtypeStats(items: DebtItem[]): Map<string, number> {
    const subtypes = new Map<string, number>();
    for (const item of items) {
      const subtype = this.extractSubtype(item);
      subtypes.set(subtype, (subtypes.get(subtype) || 0) + 1);
    }
    return subtypes;
  }

  /**
   * Generate complete HTML report
   */
  generate(): string {
    const stats = this.registry.getStats();
    const items = this.registry.getAll();
    const baseline = this.loadBaseline();
    const trendData = this.generateTrendData(baseline);
    const subtypeStats = this.getSubtypeStats(items);
    const hotspotQuadrants = this.calculateHotspotQuadrants(items);
    const debtByTheme = this.getDebtByTheme(items);
    
    // NEW: Deep Dive Analytics
    const driftMap = this.analyzeDrift(items, baseline);
    const missions = this.generateRefactorMissions(items);
    const codeSnippets = this.prepareCodeSnippetsForEmbedding(items);
    
    // Radius of Blast: Analyze import dependencies for top hotspot files
    const hotspotFiles = hotspotQuadrants.slice(0, 50).map(h => h.file);
    const importCounts = this.analyzeImportDependencies(hotspotFiles);
    
    // Enrich hotspot quadrants with dependency risk
    for (const hotspot of hotspotQuadrants) {
      const importedBy = importCounts.get(hotspot.file) || 0;
      hotspot.importedByCount = importedBy;
      hotspot.dependencyRisk = this.classifyDependencyRisk(importedBy, hotspot.debtCount);
    }
    
    const itemsWithSubtype = items.map(item => ({
      ...item,
      subtype: this.extractSubtype(item)
    }));
    
    // Calculate ratchet limit line (baseline + 10% buffer or current if no baseline)
    const ratchetLimit = baseline?.debtCount 
      ? Math.round(baseline.debtCount * 1.1) 
      : Math.round(stats.totalDebt * 1.1);

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Technical Debt Control System - Dashboard</title>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
  <style>
    /* ============================================
       TDCS - Industrial Aesthetic (NextBelt-inspired)
       ============================================ */
    :root {
      /* Primary - Deep industrial teal */
      --color-primary: #0D4F4F;
      --color-primary-light: #1A6B6B;
      --color-primary-dark: #083A3A;
      
      /* Accent - Warm copper/orange */
      --color-accent: #C65D3B;
      --color-accent-light: #E07A5A;
      --color-accent-dark: #A04A2E;
      
      /* Neutrals - Warm grays */
      --color-text: #1A1A1A;
      --color-text-secondary: #5C5C5C;
      --color-text-muted: #8A8A8A;
      --color-bg: #FAFAF8;
      --color-bg-alt: #F2F1EE;
      --color-border: #E5E4E0;
      --color-border-dark: #D1D0CC;
      
      /* Status colors */
      --color-success: #2D6A4F;
      --color-warning: #B5830B;
      --color-error: #9B2C2C;
      --color-critical: #C65D3B;
      
      /* Spacing */
      --space-xs: 4px;
      --space-sm: 8px;
      --space-md: 16px;
      --space-lg: 24px;
      --space-xl: 40px;
      
      /* Radius */
      --radius-sm: 4px;
      --radius-md: 8px;
      --radius-lg: 12px;
    }
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    
    body {
      font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--color-bg);
      color: var(--color-text);
      line-height: 1.6;
      font-size: 16px;
    }
    
    .mono { font-family: 'IBM Plex Mono', monospace; }
    
    /* Cards */
    .card {
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: var(--space-lg);
      transition: all 0.2s ease;
    }
    
    .card:hover {
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }
    
    /* Severity badges - Industrial palette */
    .severity-CRITICAL { background-color: var(--color-critical); color: white; }
    .severity-HIGH { background-color: var(--color-accent-dark); color: white; }
    .severity-MEDIUM { background-color: var(--color-warning); color: white; }
    .severity-LOW { background-color: var(--color-success); color: white; }
    .severity-INFO { background-color: var(--color-primary); color: white; }
    
    .subtype-badge { 
      background-color: var(--color-text-secondary); 
      color: white; 
      padding: 2px 8px; 
      border-radius: var(--radius-sm); 
      font-size: 11px; 
      font-family: 'IBM Plex Mono', monospace;
      font-weight: 500;
    }
    .subtype-SCHEMA { background-color: var(--color-primary); }
    .subtype-SECURITY { background-color: var(--color-error); }
    .subtype-PERFORMANCE { background-color: var(--color-accent); }
    
    .status-badge { 
      padding: 4px 12px; 
      border-radius: var(--radius-sm); 
      font-size: 12px; 
      font-weight: 600;
      letter-spacing: 0.02em;
    }
    
    .hotspot-cell { 
      transition: all 0.2s ease;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
    }
    .hotspot-cell:hover { 
      transform: translateY(-2px); 
      box-shadow: 0 8px 25px rgba(0,0,0,0.1);
      border-color: var(--color-primary);
    }
    
    .debt-row { cursor: pointer; transition: background 0.15s ease; }
    .debt-row:hover { background-color: var(--color-bg-alt); }
    .debt-details { display: none; }
    .debt-details.active { display: table-row; }
    
    /* Sortable table headers */
    .sortable { 
      cursor: pointer; 
      user-select: none;
      white-space: nowrap;
    }
    .sortable:hover { 
      background-color: var(--color-primary-light); 
      color: white;
    }
    .sort-icon { 
      opacity: 0.5; 
      margin-left: 4px;
      font-size: 0.75rem;
    }
    .sortable.asc .sort-icon::after { content: '↑'; opacity: 1; }
    .sortable.desc .sort-icon::after { content: '↓'; opacity: 1; }
    .sortable.asc .sort-icon, .sortable.desc .sort-icon { opacity: 1; color: var(--color-accent); }
    
    /* Header */
    .header {
      background: var(--color-primary);
      color: white;
      padding: var(--space-lg) var(--space-xl);
      border-bottom: 3px solid var(--color-accent);
    }
    
    .header h1 {
      font-size: 1.75rem;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    
    .header .subtitle {
      color: rgba(255,255,255,0.7);
      font-size: 0.875rem;
      font-family: 'IBM Plex Mono', monospace;
      margin-top: var(--space-xs);
    }
    
    .header .stats-badge {
      background: rgba(255,255,255,0.15);
      padding: var(--space-sm) var(--space-md);
      border-radius: var(--radius-sm);
      border: 1px solid rgba(255,255,255,0.2);
    }
    
    /* Section headers */
    .section-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--color-text);
      margin-bottom: var(--space-md);
      display: flex;
      align-items: center;
      gap: var(--space-sm);
    }
    
    /* Summary cards */
    .summary-card {
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: var(--space-lg);
      border-left: 4px solid var(--color-border);
    }
    
    .summary-card.critical { border-left-color: var(--color-critical); }
    .summary-card.high { border-left-color: var(--color-accent); }
    .summary-card.medium { border-left-color: var(--color-warning); }
    .summary-card.success { border-left-color: var(--color-success); }
    .summary-card.primary { border-left-color: var(--color-primary); }
    
    .summary-card .value {
      font-size: 2rem;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    
    .summary-card .label {
      font-size: 0.875rem;
      color: var(--color-text-secondary);
      margin-bottom: var(--space-xs);
    }
    
    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: var(--space-sm);
      background: var(--color-primary);
      color: white;
      padding: var(--space-sm) var(--space-md);
      border-radius: var(--radius-sm);
      border: none;
      font-weight: 500;
      font-size: 0.875rem;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: 'Space Grotesk', sans-serif;
    }
    
    .btn:hover {
      background: var(--color-primary-dark);
    }
    
    .btn-secondary {
      background: transparent;
      color: var(--color-text-secondary);
      border: 1px solid var(--color-border-dark);
    }
    
    .btn-secondary:hover {
      background: var(--color-bg-alt);
      color: var(--color-text);
    }
    
    /* Form elements */
    select, input[type="text"] {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.875rem;
      padding: var(--space-sm) var(--space-md);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: #fff;
      color: var(--color-text);
      transition: border-color 0.2s ease;
    }
    
    select:focus, input[type="text"]:focus {
      outline: none;
      border-color: var(--color-primary);
    }
    
    /* Table */
    table {
      width: 100%;
      border-collapse: collapse;
    }
    
    th {
      text-align: left;
      padding: var(--space-md);
      background: var(--color-bg-alt);
      font-weight: 600;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-secondary);
      border-bottom: 2px solid var(--color-border);
    }
    
    td {
      padding: var(--space-md);
      border-bottom: 1px solid var(--color-border);
      font-size: 0.875rem;
    }
    
    /* Grid */
    .container { max-width: 100%; margin: 0 auto; padding: var(--space-lg) var(--space-xl); }
    .grid { display: grid; gap: var(--space-md); }
    .grid-2 { grid-template-columns: repeat(2, 1fr); }
    .grid-3 { grid-template-columns: repeat(3, 1fr); }
    .grid-4 { grid-template-columns: repeat(4, 1fr); }
    .grid-6 { grid-template-columns: repeat(6, 1fr); }
    
    @media (max-width: 1024px) {
      .grid-4 { grid-template-columns: repeat(2, 1fr); }
      .grid-6 { grid-template-columns: repeat(3, 1fr); }
    }
    
    @media (max-width: 768px) {
      .grid-2, .grid-3, .grid-4, .grid-6 { grid-template-columns: 1fr; }
    }
    
    /* Section cards */
    .section-card {
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: var(--space-lg);
      margin-bottom: var(--space-lg);
    }
    
    .section-card.schema { border-top: 3px solid var(--color-primary); }
    .section-card.security { border-top: 3px solid var(--color-error); }
    .section-card.critical { border-top: 3px solid var(--color-critical); }
    
    /* Animation */
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    .pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
    
    /* Scrollbar */
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: var(--color-bg-alt); }
    ::-webkit-scrollbar-thumb { background: var(--color-border-dark); border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--color-text-muted); }
    
    /* ============================================
       ACTION SIDEBAR - Slide-out Detail Panel
       ============================================ */
    .action-sidebar {
      position: fixed;
      top: 0;
      right: -500px;
      width: 500px;
      height: 100vh;
      background: #fff;
      box-shadow: -4px 0 20px rgba(0,0,0,0.15);
      z-index: 1000;
      transition: right 0.3s ease-in-out;
      overflow-y: auto;
      padding: var(--space-xl);
    }
    
    .action-sidebar.open { right: 0; }
    
    .action-sidebar-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.4);
      z-index: 999;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease;
    }
    
    .action-sidebar-overlay.open { opacity: 1; visibility: visible; }
    
    .action-sidebar-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: var(--space-lg);
      padding-bottom: var(--space-md);
      border-bottom: 2px solid var(--color-border);
    }
    
    .action-sidebar-close {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: var(--color-text-muted);
      transition: color 0.2s;
    }
    
    .action-sidebar-close:hover { color: var(--color-text); }
    
    /* Waiver Status Indicators */
    .waiver-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      font-size: 0.75rem;
      font-weight: 600;
    }
    
    .waiver-status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    
    .waiver-status.green { background: rgba(45, 106, 79, 0.15); color: #2D6A4F; }
    .waiver-status.green .waiver-status-dot { background: #2D6A4F; }
    
    .waiver-status.yellow { background: rgba(181, 131, 11, 0.15); color: #8B6914; }
    .waiver-status.yellow .waiver-status-dot { background: #B5830B; }
    
    .waiver-status.red { background: rgba(155, 44, 44, 0.15); color: #9B2C2C; }
    .waiver-status.red .waiver-status-dot { background: #9B2C2C; }
    
    /* Copy Button */
    .copy-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      background: var(--color-bg-alt);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 0.75rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .copy-btn:hover { background: var(--color-primary); color: white; border-color: var(--color-primary); }
    .copy-btn.copied { background: var(--color-success); color: white; border-color: var(--color-success); }
    
    /* Quadrant Chart Legend */
    .quadrant-legend {
      display: flex;
      gap: var(--space-md);
      flex-wrap: wrap;
      margin-top: var(--space-md);
    }
    
    .quadrant-legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.75rem;
      color: var(--color-text-secondary);
      cursor: pointer;
      padding: 4px 8px;
      border-radius: var(--radius-sm);
      transition: background 0.2s;
    }
    
    .quadrant-legend-item:hover { background: var(--color-bg-alt); }
    
    .quadrant-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    
    .quadrant-dot.critical { background: #9B2C2C; }
    .quadrant-dot.refactor { background: #B5830B; }
    .quadrant-dot.monitor { background: #0D4F4F; }
    .quadrant-dot.stable { background: #2D6A4F; }
    
    /* Debt Theme Cards */
    .theme-card {
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: var(--space-md);
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .theme-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    
    .theme-card.active {
      border-color: var(--color-primary);
      box-shadow: 0 0 0 2px rgba(13, 79, 79, 0.2);
    }
    
    /* Virtual Scroll Container */
    .virtual-table-container {
      height: 600px;
      overflow-y: auto;
      position: relative;
    }
    
    .virtual-table-content {
      position: relative;
    }
    
    /* Toast Notification */
    .toast {
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 12px 24px;
      background: var(--color-primary);
      color: white;
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      z-index: 2000;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.3s ease;
    }
    
    .toast.show { opacity: 1; transform: translateY(0); }

    /* Tab Navigation */
    .tab-navigation {
      background: var(--color-bg-alt);
      border-bottom: 2px solid var(--color-border);
      display: flex;
      gap: 0;
      padding: 0 var(--space-xl);
    }
    
    .tab-button {
      padding: var(--space-md) var(--space-lg);
      border: none;
      background: transparent;
      color: var(--color-text-secondary);
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.95rem;
      font-weight: 500;
      cursor: pointer;
      border-bottom: 3px solid transparent;
      margin-bottom: -2px;
      transition: all 0.2s ease;
    }
    
    .tab-button:hover {
      color: var(--color-primary);
      background: rgba(13, 79, 79, 0.05);
    }
    
    .tab-button.active {
      color: var(--color-primary);
      border-bottom-color: var(--color-accent);
      background: white;
    }
    
    .tab-panel {
      display: none;
    }
    
    .tab-panel.active {
      display: block;
    }

    /* About Tab Styles */
    .about-section {
      background: white;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: var(--space-lg);
      margin-bottom: var(--space-lg);
    }
    
    .about-section h3 {
      color: var(--color-primary);
      font-size: 1.25rem;
      margin-bottom: var(--space-md);
      display: flex;
      align-items: center;
      gap: var(--space-sm);
    }
    
    .about-section h4 {
      color: var(--color-text);
      font-size: 1rem;
      margin: var(--space-md) 0 var(--space-sm) 0;
      font-weight: 600;
    }
    
    .about-section p {
      color: var(--color-text-secondary);
      margin-bottom: var(--space-sm);
      line-height: 1.7;
    }
    
    .about-section ul {
      margin-left: var(--space-lg);
      color: var(--color-text-secondary);
    }
    
    .about-section li {
      margin-bottom: var(--space-xs);
    }
    
    .about-section code {
      background: var(--color-bg-alt);
      padding: 2px 6px;
      border-radius: var(--radius-sm);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 0.85rem;
      color: var(--color-primary);
    }
    
    .definition-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--space-md);
    }
    
    .definition-card {
      background: var(--color-bg-alt);
      border-radius: var(--radius-md);
      padding: var(--space-md);
      border-left: 4px solid var(--color-primary);
    }
    
    .definition-card.critical { border-left-color: var(--color-critical); }
    .definition-card.high { border-left-color: var(--color-accent); }
    .definition-card.medium { border-left-color: var(--color-warning); }
    .definition-card.low { border-left-color: var(--color-success); }
    
    .definition-card h5 {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--color-text);
      margin-bottom: var(--space-xs);
    }
    
    .definition-card p {
      font-size: 0.875rem;
      margin-bottom: 0;
    }
    
    .formula-box {
      background: var(--color-primary-dark);
      color: white;
      padding: var(--space-md);
      border-radius: var(--radius-md);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 0.9rem;
      margin: var(--space-sm) 0;
    }
  </style>
</head>
<body>
  <!-- Action Sidebar (Slide-out Detail Panel) -->
  <div class="action-sidebar-overlay" onclick="closeActionSidebar()"></div>
  <aside class="action-sidebar" id="actionSidebar">
    <div class="action-sidebar-header">
      <div>
        <h3 id="sidebarTitle" style="font-size: 1.25rem; color: var(--color-primary); margin-bottom: 4px;">Item Details</h3>
        <p id="sidebarSubtitle" class="mono" style="font-size: 0.75rem; color: var(--color-text-muted);"></p>
      </div>
      <button class="action-sidebar-close" onclick="closeActionSidebar()">&times;</button>
    </div>
    <div id="sidebarContent"></div>
  </aside>
  
  <!-- Toast Notification -->
  <div class="toast" id="toast"></div>

  <!-- Header -->
  <header class="header">
    <div class="container" style="display: flex; justify-content: space-between; align-items: center; padding-top: 0; padding-bottom: 0;">
      <div>
        <h1>🎯 Technical Debt Control System</h1>
        <p class="subtitle">Interactive Dashboard • Generated ${new Date().toLocaleString()}</p>
      </div>
      <div class="stats-badge" style="text-align: right;">
        <div style="font-size: 1.75rem; font-weight: 700;">${stats.totalDebt}</div>
        <div style="font-size: 0.75rem; opacity: 0.8;">Active Issues</div>
      </div>
    </div>
  </header>

  <!-- Tab Navigation -->
  <nav class="tab-navigation">
    <button class="tab-button active" onclick="switchTab('dashboard')">📊 Dashboard</button>
    <button class="tab-button" onclick="switchTab('about')">ℹ️ About</button>
  </nav>

  <!-- Dashboard Tab -->
  <div id="tab-dashboard" class="tab-panel active">
  <main class="container">
    <!-- Executive Summary Cards -->
    <section style="margin-bottom: var(--space-xl);">
      <h2 class="section-title">📊 Executive Summary</h2>
      <div class="grid grid-4">
        ${this.generateSummaryCards(stats, baseline)}
      </div>
    </section>

    <!-- Ratchet Status -->
    <section class="section-card" style="margin-bottom: var(--space-xl);">
      <h2 class="section-title">🔒 The Ratchet - Quality Baseline</h2>
      <div class="grid grid-2">
        <div>
          <canvas id="coverageChart" height="200"></canvas>
        </div>
        <div>
          <canvas id="debtTrendChart" height="200"></canvas>
        </div>
      </div>
    </section>

    <!-- Severity Breakdown -->
    <section class="section-card">
      <h2 class="section-title">⚠️ Debt by Severity & Type</h2>
      <div class="grid grid-3">
        <div>
          <canvas id="severityChart" height="200"></canvas>
        </div>
        <div>
          <canvas id="typeChart" height="200"></canvas>
        </div>
        <div>
          <canvas id="subtypeChart" height="200"></canvas>
        </div>
      </div>
    </section>

    <!-- Category Quick Stats -->
    <section class="section-card">
      <h2 class="section-title">📋 Issue Categories</h2>
      <div class="grid grid-6">
        ${this.generateCategoryCards(items)}
      </div>
    </section>

    <!-- Hotspot Quadrant (Churn vs Debt Density Scatter Plot) -->
    <section class="section-card">
      <h2 class="section-title">🎯 Hotspot Quadrant - Priority Matrix</h2>
      <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-bottom: var(--space-md);">
        Files plotted by <strong>Churn Score</strong> (Y-axis) vs <strong>Debt Density</strong> (X-axis, issues per 100 lines). 
        Click quadrants to filter. <span style="color: var(--color-error);">🔴 Critical = Code Cancer</span>
      </p>
      <div class="grid grid-2">
        <div style="position: relative;">
          <canvas id="hotspotQuadrantChart" height="300"></canvas>
          <div class="quadrant-legend">
            <div class="quadrant-legend-item" onclick="filterByQuadrant('critical')">
              <span class="quadrant-dot critical"></span> Critical (High Churn + High Density)
            </div>
            <div class="quadrant-legend-item" onclick="filterByQuadrant('refactor')">
              <span class="quadrant-dot refactor"></span> Refactor (Low Churn + High Density)
            </div>
            <div class="quadrant-legend-item" onclick="filterByQuadrant('monitor')">
              <span class="quadrant-dot monitor"></span> Monitor (High Churn + Low Density)
            </div>
            <div class="quadrant-legend-item" onclick="filterByQuadrant('stable')">
              <span class="quadrant-dot stable"></span> Stable (Low Churn + Low Density)
            </div>
          </div>
        </div>
        <div>
          <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: var(--space-md);">🔥 Top Code Cancer Files</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-sm); max-height: 320px; overflow-y: auto;">
            ${this.generateQuadrantHotspotList(hotspotQuadrants)}
          </div>
        </div>
      </div>
    </section>

    <!-- Debt Themes Section -->
    <section class="section-card">
      <h2 class="section-title">🏷️ Debt Themes</h2>
      <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-bottom: var(--space-md);">
        Issues grouped by strategic theme. Click a theme to filter the Debt Explorer.
      </p>
      <div class="grid grid-6">
        ${this.generateDebtThemeCards(debtByTheme)}
      </div>
    </section>

    <!-- Top Hotspots Heatmap (Legacy) -->
    <section class="section-card">
      <h2 class="section-title">🔥 Top Hotspots</h2>
      <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-bottom: var(--space-md);">Files with highest debt concentration and churn. Click to filter.</p>
      <div class="grid grid-3">
        ${this.generateHotspotCards(stats.topHotspots)}
      </div>
    </section>

    <!-- NEW: Mission Control - Batch Refactoring -->
    ${this.generateMissionControlSection(missions)}

    <!-- NEW: Debt Velocity - Temporal Drift Analysis -->
    ${this.generateDebtVelocitySection(items, driftMap)}

    <!-- Schema Standardization Section -->
    ${this.generateSchemaSection(items)}

    <!-- Security Issues Section -->
    ${this.generateSecuritySection(items)}

    <!-- Critical Items Alert -->
    ${this.generateCriticalItemsSection(items)}

    <!-- Expired Waivers Alert -->
    ${this.generateExpiredWaiversSection()}

    <!-- Interactive Debt Explorer -->
    <section class="section-card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
        <h2 class="section-title" style="margin-bottom: 0;">🔍 Debt Explorer</h2>
        <span id="filteredCount" class="mono" style="color: var(--color-text-muted); font-size: 0.875rem;">${items.length} items</span>
      </div>
      
      <!-- Advanced Filters -->
      <div style="display: flex; flex-wrap: wrap; gap: var(--space-md); margin-bottom: var(--space-lg);">
        <select id="filterSeverity" title="Filter by severity">
          <option value="">All Severities</option>
          <option value="CRITICAL">🔴 Critical</option>
          <option value="HIGH">🟠 High</option>
          <option value="MEDIUM">🟡 Medium</option>
          <option value="LOW">🟢 Low</option>
        </select>
        <select id="filterType" title="Filter by debt type">
          <option value="">All Types</option>
          ${Object.values(DebtType).map(t => `<option value="${t}">${t}</option>`).join('')}
        </select>
        <select id="filterSubtype" title="Filter by subtype">
          <option value="">All Subtypes</option>
          ${Array.from(subtypeStats.keys()).sort().map(s => `<option value="${s}">${s} (${subtypeStats.get(s)})</option>`).join('')}
        </select>
        <select id="filterTheme" title="Filter by debt theme">
          <option value="">All Themes</option>
          <option value="DATA_INTEGRITY">📐 Data Integrity</option>
          <option value="SECURITY_PERIMETER">🔐 Security Perimeter</option>
          <option value="OPERATIONAL_RISK">⚡ Operational Risk</option>
          <option value="CODE_QUALITY">🧩 Code Quality</option>
          <option value="TESTING">🧪 Testing</option>
          <option value="DOCUMENTATION">📝 Documentation</option>
        </select>
        <select id="filterStatus" title="Filter by status">
          <option value="NOT_RESOLVED" selected>Not Resolved</option>
          <option value="">All Statuses</option>
          <option value="IDENTIFIED">Identified</option>
          <option value="REMEDIATING">Remediating</option>
          <option value="WAIVED">Waived</option>
          <option value="RESOLVED">Resolved</option>
        </select>
        <select id="filterQuadrant" title="Filter by hotspot quadrant">
          <option value="">All Quadrants</option>
          <option value="critical">🔴 Critical (Code Cancer)</option>
          <option value="refactor">🟠 Refactor (Cold but Brittle)</option>
          <option value="monitor">🔵 Monitor (Active, Healthy)</option>
          <option value="stable">🟢 Stable (Leave Alone)</option>
        </select>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: var(--space-md); margin-bottom: var(--space-lg);">
        <div style="flex: 1; min-width: 250px; position: relative;">
          <input type="text" id="filterSearch" placeholder="Search files, descriptions... (supports RegEx: backend/.*sql)" style="width: 100%; padding-right: 80px;">
          <label style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); display: flex; align-items: center; gap: 4px; font-size: 0.75rem; color: var(--color-text-muted);">
            <input type="checkbox" id="regexToggle" style="margin: 0;"> RegEx
          </label>
        </div>
        <button onclick="clearFilters()" class="btn btn-secondary">🔄 Clear</button>
        <button onclick="exportToCSV()" class="btn btn-primary" style="background: var(--color-primary); color: white; border: none; padding: 8px 16px; border-radius: var(--radius-sm); cursor: pointer;">📥 Export CSV</button>
      </div>

        <!-- Debt Table with Virtual Scrolling -->
        <div class="virtual-table-container" id="tableContainer">
          <table>
            <thead style="position: sticky; top: 0; z-index: 10;">
              <tr>
                <th class="sortable" data-sort="file" onclick="sortTable('file')">File <span class="sort-icon">⇅</span></th>
                <th class="sortable" data-sort="type" onclick="sortTable('type')">Type <span class="sort-icon">⇅</span></th>
                <th class="sortable" data-sort="subtype" onclick="sortTable('subtype')">Subtype <span class="sort-icon">⇅</span></th>
                <th class="sortable" data-sort="severity" onclick="sortTable('severity')">Severity <span class="sort-icon">⇅</span></th>
                <th class="sortable" data-sort="status" onclick="sortTable('status')">Status <span class="sort-icon">⇅</span></th>
                <th class="sortable" data-sort="theme" onclick="sortTable('theme')">Theme <span class="sort-icon">⇅</span></th>
                <th>Waiver</th>
                <th class="sortable" data-sort="churnScore" onclick="sortTable('churnScore')">Churn <span class="sort-icon">⇅</span></th>
                <th class="sortable" data-sort="quadrant" onclick="sortTable('quadrant')">Quadrant <span class="sort-icon">⇅</span></th>
                <th class="sortable" data-sort="debtDensity" onclick="sortTable('debtDensity')">Density <span class="sort-icon">⇅</span></th>
                <th style="width: 80px;">Actions</th>
              </tr>
            </thead>
            <tbody id="debtTableBody">
              <!-- Rendered by JavaScript for virtual scrolling -->
            </tbody>
          </table>
        </div>
        <div style="margin-top: var(--space-md); display: flex; justify-content: space-between; align-items: center;">
          <span id="paginationInfo" class="mono" style="font-size: 0.75rem; color: var(--color-text-muted);">Showing 1-100 of ${items.length}</span>
          <div style="display: flex; gap: var(--space-sm);">
            <button onclick="prevPage()" class="btn btn-secondary" id="prevBtn" disabled>← Prev</button>
            <button onclick="nextPage()" class="btn btn-secondary" id="nextBtn">Next →</button>
          </div>
        </div>
    </section>

    <!-- Footer -->
    <footer style="text-align: center; padding: var(--space-xl); color: var(--color-text-muted); font-size: 0.875rem; border-top: 1px solid var(--color-border); margin-top: var(--space-xl);">
      <p>Generated by <strong style="color: var(--color-primary);">Technical Debt Control System</strong></p>
      <p class="mono" style="margin-top: var(--space-xs); font-size: 0.75rem;">${new Date().toLocaleDateString()} • Audit-ready for SOC 2 compliance</p>
    </footer>
  </main>
  </div>

  <!-- About Tab -->
  <div id="tab-about" class="tab-panel">
    <div class="container" style="padding-top: var(--space-xl);">
      <h2 style="font-size: 1.75rem; color: var(--color-primary); margin-bottom: var(--space-lg);">📚 Technical Debt Control System Documentation</h2>
      
      <!-- Debt Types Section -->
      <section class="about-section">
        <h3>🏷️ Debt Types</h3>
        <p>Technical debt is categorized into the following primary types based on the nature of the issue:</p>
        
        <div class="definition-grid">
          <div class="definition-card">
            <h5>📐 ARCHITECTURAL</h5>
            <p>Structural issues that affect the overall design and organization of the codebase. Includes god files (>500 lines), god functions (>100 lines), tight coupling, and circular dependencies.</p>
          </div>
          <div class="definition-card">
            <h5>⚡ PERFORMANCE</h5>
            <p>Issues that impact application speed and resource usage. Includes N+1 queries, unbounded database queries, sync operations in async contexts, and memory leaks.</p>
          </div>
          <div class="definition-card">
            <h5>🔐 SECURITY</h5>
            <p>Vulnerabilities that could be exploited. Includes SQL injection, XSS risks, hardcoded secrets, weak cryptography, and path traversal vulnerabilities.</p>
          </div>
          <div class="definition-card">
            <h5>🧩 MAINTAINABILITY</h5>
            <p>Issues that make code harder to understand and modify. Includes high cognitive complexity (>15), excessive nesting, duplicate code, and poor naming conventions.</p>
          </div>
          <div class="definition-card">
            <h5>🧪 TESTING</h5>
            <p>Gaps in test coverage and test quality. Includes untested API endpoints, low coverage on high-churn files, hard dependencies that block testing, and brittle tests.</p>
          </div>
          <div class="definition-card">
            <h5>📝 DOCUMENTATION</h5>
            <p>Missing or inadequate documentation. Includes missing JSDoc/docstrings for public APIs, magic numbers without explanation, and undocumented complex logic.</p>
          </div>
        </div>
      </section>

      <!-- Subtypes Section -->
      <section class="about-section">
        <h3>🔖 Common Subtypes</h3>
        <p>Each debt type contains specific subtypes for precise categorization:</p>
        
        <h4>🔐 Security Subtypes</h4>
        <ul>
          <li><code>SQL_INJECTION</code> - String interpolation in SQL queries instead of parameterized queries</li>
          <li><code>HARDCODED_SECRET</code> - API keys, passwords, or tokens embedded in source code</li>
          <li><code>XSS_RISK</code> - Unsanitized user input rendered in HTML (dangerouslySetInnerHTML)</li>
          <li><code>SHELL_INJECTION</code> - User input passed to shell commands without sanitization</li>
          <li><code>WEAK_CRYPTO</code> - Use of deprecated algorithms (MD5, SHA1, DES)</li>
          <li><code>PATH_TRAVERSAL</code> - Unsanitized file paths that could access unauthorized files</li>
        </ul>
        
        <h4>⚡ Performance Subtypes</h4>
        <ul>
          <li><code>N_PLUS_ONE</code> / <code>N+1_QUERY</code> - Database query inside a loop, causing excessive queries</li>
          <li><code>SYNC_IN_ASYNC</code> - Synchronous blocking calls inside async functions</li>
          <li><code>UNBOUNDED_QUERY</code> - SELECT * without LIMIT, potentially returning millions of rows</li>
          <li><code>MEMORY_LEAK</code> - Event listeners or intervals without cleanup</li>
        </ul>
        
        <h4>🧩 Code Quality Subtypes</h4>
        <ul>
          <li><code>COGNITIVE_COMPLEXITY</code> - Function complexity score exceeds threshold (>15)</li>
          <li><code>GOD_FUNCTION</code> - Function exceeds 100 lines (CRITICAL if >200 lines)</li>
          <li><code>GOD_FILE</code> - File exceeds 500 lines (CRITICAL if >2000 lines)</li>
          <li><code>HOOK_OVERLOAD</code> - React component with more than 5 useEffect hooks</li>
        </ul>
        
        <h4>📐 Schema/Data Integrity Subtypes</h4>
        <ul>
          <li><code>CASING_VIOLATION</code> - Inconsistent casing (snake_case vs camelCase)</li>
          <li><code>VOCABULARY_DEBT</code> - Same entity with different names across layers</li>
          <li><code>MISSING_PLURALIZATION</code> - Table name not properly pluralized</li>
          <li><code>TRUNCATED_NAME</code> - Abbreviated names that reduce clarity (e.g., 'wo' instead of 'work_order')</li>
        </ul>
      </section>

      <!-- Severity Section -->
      <section class="about-section">
        <h3>⚠️ Severity Levels</h3>
        <p>Severity is determined by the impact and urgency of the debt item:</p>
        
        <div class="definition-grid">
          <div class="definition-card critical">
            <h5>🔴 CRITICAL</h5>
            <p><strong>Immediate action required.</strong> Security vulnerabilities, expired waivers, or architectural issues that block development. Examples: SQL injection, files >2000 lines, production secrets in code.</p>
          </div>
          <div class="definition-card high">
            <h5>🟠 HIGH</h5>
            <p><strong>Address within current sprint.</strong> Performance issues affecting users, untested critical paths, or maintainability blockers. Examples: N+1 queries, god functions >100 lines.</p>
          </div>
          <div class="definition-card medium">
            <h5>🟡 MEDIUM</h5>
            <p><strong>Plan for upcoming sprints.</strong> Code quality issues that slow down development but don't block it. Examples: Cognitive complexity >15, missing tests for non-critical code.</p>
          </div>
          <div class="definition-card low">
            <h5>🟢 LOW</h5>
            <p><strong>Address when convenient.</strong> Minor improvements that enhance code quality. Examples: Missing documentation, minor naming inconsistencies, optimization opportunities.</p>
          </div>
        </div>
        
        <h4>Automatic Severity Escalation</h4>
        <p>Severity is automatically escalated in these cases:</p>
        <ul>
          <li><strong>High Churn Files:</strong> Issues in files with churn score >75 are escalated by one level</li>
          <li><strong>Entry Point Paths:</strong> Issues in <code>/api/</code>, <code>/middleware/</code>, or <code>/auth/</code> paths are escalated</li>
          <li><strong>Expired Waivers:</strong> Any expired waiver becomes CRITICAL for SOC 2 compliance</li>
        </ul>
      </section>

      <!-- Churn Score Section -->
      <section class="about-section">
        <h3>🔄 Churn Score Calculation</h3>
        <p>Churn score measures how frequently a file has been modified, indicating areas of high activity and potential instability.</p>
        
        <div class="formula-box">
          Churn Score = (Git Commits in 90 days × 0.5) + (Lines Changed × 0.3) + (Unique Authors × 0.2)
        </div>
        
        <h4>Score Interpretation</h4>
        <ul>
          <li><strong>0-25 (Low):</strong> Stable code, rarely modified</li>
          <li><strong>26-50 (Medium):</strong> Moderate activity, normal development</li>
          <li><strong>51-75 (High):</strong> Frequently modified, higher risk of bugs</li>
          <li><strong>76-100 (Critical):</strong> Hotspot requiring attention, debt is auto-escalated</li>
        </ul>
        
        <p><strong>Why it matters:</strong> High-churn files with technical debt are "Code Cancer" - they spread problems quickly as developers touch them frequently. Prioritize fixing debt in high-churn areas first.</p>
      </section>

      <!-- Debt Density Section -->
      <section class="about-section">
        <h3>📏 Debt Density Calculation</h3>
        <p>Debt density normalizes the number of issues relative to file size, allowing fair comparison between files of different lengths.</p>
        
        <div class="formula-box">
          Debt Density = (Number of Debt Items in File ÷ Lines of Code) × 100
        </div>
        
        <h4>Score Interpretation</h4>
        <ul>
          <li><strong>0-2 (Healthy):</strong> Well-maintained code, minimal issues per 100 lines</li>
          <li><strong>2-5 (Moderate):</strong> Some technical debt accumulating</li>
          <li><strong>5-10 (High):</strong> Significant debt concentration, consider refactoring</li>
          <li><strong>>10 (Critical):</strong> Severely problematic, prioritize for remediation</li>
        </ul>
        
        <p><strong>Example:</strong> A 500-line file with 15 debt items has a density of 3.0 (15÷500×100).</p>
      </section>

      <!-- Hotspot Quadrant Section -->
      <section class="about-section">
        <h3>🎯 Hotspot Quadrant</h3>
        <p>The Hotspot Quadrant plots files by Churn Score (Y-axis) vs Debt Density (X-axis) to prioritize remediation efforts:</p>
        
        <div class="definition-grid">
          <div class="definition-card critical">
            <h5>🔴 Critical (Top-Right)</h5>
            <p><strong>High Churn + High Density.</strong> "Code Cancer" - frequently modified files with many issues. Highest priority for remediation.</p>
          </div>
          <div class="definition-card high">
            <h5>🟠 Refactor (Bottom-Right)</h5>
            <p><strong>Low Churn + High Density.</strong> Legacy debt in stable code. Schedule for planned refactoring sprints.</p>
          </div>
          <div class="definition-card medium">
            <h5>🔵 Monitor (Top-Left)</h5>
            <p><strong>High Churn + Low Density.</strong> Active development with good practices. Keep an eye on quality.</p>
          </div>
          <div class="definition-card low">
            <h5>🟢 Stable (Bottom-Left)</h5>
            <p><strong>Low Churn + Low Density.</strong> Healthy code that rarely changes. Lowest priority for intervention.</p>
          </div>
        </div>
      </section>

      <!-- The Ratchet Section -->
      <section class="about-section">
        <h3>🔒 The Ratchet Principle</h3>
        <p>The Ratchet is the core enforcement mechanism that ensures <strong>non-negative quality progress</strong>:</p>
        
        <ul>
          <li><strong>Coverage Floor:</strong> Code coverage can never drop below the baseline. If a module has 75% coverage, any PR touching it must maintain ≥75%.</li>
          <li><strong>Debt Count Ceiling:</strong> New debt cannot be introduced without a waiver. Total debt count must not exceed baseline.</li>
          <li><strong>Waiver Expiration:</strong> All waivers have a TTL (time-to-live). Expired waivers become CRITICAL violations.</li>
        </ul>
        
        <h4>Baseline Evolution</h4>
        <p>When quality improves (coverage increases or debt decreases), the baseline automatically updates to the new, higher standard. The ratchet only moves in one direction - toward better quality.</p>
        
        <div class="formula-box">
          if (PR.coverage ≥ baseline.coverage && PR.debtCount ≤ baseline.debtCount) {
            baseline = PR.metrics;  // Ratchet up!
          }
        </div>
      </section>

      <!-- Debt Themes Section -->
      <section class="about-section">
        <h3>🎨 Debt Themes</h3>
        <p>Themes group related subtypes for strategic remediation planning:</p>
        
        <div class="definition-grid">
          <div class="definition-card" style="border-left-color: #7B5EA7;">
            <h5>📐 Data Integrity</h5>
            <p>Schema consistency, naming conventions, vocabulary alignment across layers (SQL, Python, TypeScript).</p>
          </div>
          <div class="definition-card" style="border-left-color: #9B2C2C;">
            <h5>🔐 Security Perimeter</h5>
            <p>All security vulnerabilities including injection attacks, secrets management, and cryptographic issues.</p>
          </div>
          <div class="definition-card" style="border-left-color: #C65D3B;">
            <h5>⚡ Operational Risk</h5>
            <p>Performance and reliability issues that affect production systems.</p>
          </div>
          <div class="definition-card" style="border-left-color: #B5830B;">
            <h5>🧩 Code Quality</h5>
            <p>Maintainability issues including complexity, file size, and code organization.</p>
          </div>
          <div class="definition-card" style="border-left-color: #0D4F4F;">
            <h5>🧪 Testing</h5>
            <p>Test coverage gaps, brittle tests, and testability issues.</p>
          </div>
          <div class="definition-card" style="border-left-color: #5C5C5C;">
            <h5>📝 Documentation</h5>
            <p>Missing docs, undocumented APIs, and knowledge debt.</p>
          </div>
        </div>
      </section>

      <!-- Status Lifecycle Section -->
      <section class="about-section">
        <h3>🔄 Debt Lifecycle</h3>
        <p>Each debt item progresses through the following states:</p>
        
        <div class="formula-box" style="background: var(--color-primary-light);">
          IDENTIFIED → WAIVED (optional) → REMEDIATING → RESOLVED
        </div>
        
        <ul>
          <li><code>IDENTIFIED</code> - Newly detected, awaiting triage</li>
          <li><code>WAIVED</code> - Approved exception with expiration date and business rationale</li>
          <li><code>REMEDIATING</code> - Actively being fixed (linked to a PR or issue)</li>
          <li><code>RESOLVED</code> - Fixed and verified, removed from active debt count</li>
        </ul>
      </section>

    </div>
  </div>

  <script>
    // Tab Switching Function
    function switchTab(tabName) {
      // Hide all tab panels
      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
      });
      // Remove active class from all buttons
      document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
      });
      // Show selected tab panel
      document.getElementById('tab-' + tabName).classList.add('active');
      // Add active class to clicked button
      event.target.classList.add('active');
    }

    // Chart.js Configuration - Industrial Palette
    const chartColors = {
      primary: '#0D4F4F',
      primaryLight: '#1A6B6B',
      accent: '#C65D3B',
      accentLight: '#E07A5A',
      success: '#2D6A4F',
      warning: '#B5830B',
      error: '#9B2C2C',
      text: '#5C5C5C',
      border: '#E5E4E0'
    };

    // Severity Distribution Chart
    new Chart(document.getElementById('severityChart'), {
      type: 'doughnut',
      data: {
        labels: ${JSON.stringify(Object.keys(stats.bySeverity))},
        datasets: [{
          data: ${JSON.stringify(Object.values(stats.bySeverity))},
          backgroundColor: ['#9B2C2C', '#C65D3B', '#B5830B', '#2D6A4F', '#0D4F4F']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: { display: true, text: 'By Severity', color: '#3A3A3A', font: { family: 'Space Grotesk', weight: 600 } },
          legend: { position: 'bottom', labels: { font: { family: 'Space Grotesk' } } }
        }
      }
    });

    // Type Distribution Chart
    new Chart(document.getElementById('typeChart'), {
      type: 'bar',
      data: {
        labels: ${JSON.stringify(Object.keys(stats.byType))},
        datasets: [{
          label: 'Count',
          data: ${JSON.stringify(Object.values(stats.byType))},
          backgroundColor: chartColors.primary
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: { display: true, text: 'By Type', color: '#3A3A3A', font: { family: 'Space Grotesk', weight: 600 } },
          legend: { display: false }
        },
        scales: {
          y: { beginAtZero: true, ticks: { font: { family: 'Space Grotesk' } } },
          x: { ticks: { font: { family: 'Space Grotesk' } } }
        }
      }
    });

    // Subtype Distribution Chart (Top 10)
    const subtypeData = ${JSON.stringify(Array.from(subtypeStats.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10))};
    new Chart(document.getElementById('subtypeChart'), {
      type: 'bar',
      data: {
        labels: subtypeData.map(s => s[0]),
        datasets: [{
          label: 'Count',
          data: subtypeData.map(s => s[1]),
          backgroundColor: subtypeData.map(s => {
            const name = s[0];
            if (['CASING_VIOLATION','VOCABULARY_DEBT','MISSING_PLURALIZATION','ORPHANED_FOREIGN_KEY','INCONSISTENT_SCHEMA','TRUNCATED_NAME'].includes(name)) return '#7B5EA7';
            if (['SQL_INJECTION','HARDCODED_SECRET','XSS_RISK','SHELL_INJECTION','PATH_TRAVERSAL'].includes(name)) return '#9B2C2C';
            if (['N_PLUS_ONE','N+1_QUERY','SYNC_IN_ASYNC','MEMORY_LEAK'].includes(name)) return '#C65D3B';
            return '#0D4F4F';
          })
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
          title: { display: true, text: 'Top 10 Issue Subtypes', color: '#3A3A3A', font: { family: 'Space Grotesk', weight: 600 } },
          legend: { display: false }
        },
        scales: {
          x: { beginAtZero: true, ticks: { font: { family: 'Space Grotesk' } } },
          y: { ticks: { font: { family: 'Space Grotesk' } } }
        }
      }
    });

    // Coverage Trend Chart
    new Chart(document.getElementById('coverageChart'), {
      type: 'line',
      data: {
        labels: ${JSON.stringify(trendData.labels)},
        datasets: [{
          label: 'Line Coverage %',
          data: ${JSON.stringify(trendData.coverage)},
          borderColor: chartColors.success,
          backgroundColor: 'rgba(45, 106, 79, 0.1)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: { display: true, text: 'Coverage Trend (Ratchet Baseline)', color: '#3A3A3A', font: { family: 'Space Grotesk', weight: 600 } }
        },
        scales: {
          y: { min: 0, max: 100, title: { display: true, text: 'Coverage %', font: { family: 'Space Grotesk' } }, ticks: { font: { family: 'Space Grotesk' } } }
        }
      }
    });

    // Debt Trend Chart with Ratchet Line
    new Chart(document.getElementById('debtTrendChart'), {
      type: 'line',
      data: {
        labels: ${JSON.stringify(trendData.labels)},
        datasets: [
          {
            label: 'Debt Count',
            data: ${JSON.stringify(trendData.debtCount)},
            borderColor: chartColors.accent,
            backgroundColor: 'rgba(198, 93, 59, 0.1)',
            fill: true,
            tension: 0.3
          },
          {
            label: 'Ratchet Limit',
            data: ${JSON.stringify(trendData.labels.map(() => ratchetLimit))},
            borderColor: chartColors.error,
            borderDash: [5, 5],
            borderWidth: 2,
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: { display: true, text: 'Debt Trend with Ratchet Limit', color: '#3A3A3A', font: { family: 'Space Grotesk', weight: 600 } },
          legend: { position: 'bottom' }
        },
        scales: {
          y: { beginAtZero: true, title: { display: true, text: 'Count' } }
        }
      }
    });

    // Hotspot Quadrant Scatter Chart
    const hotspotData = ${JSON.stringify(hotspotQuadrants.slice(0, 50))};
    new Chart(document.getElementById('hotspotQuadrantChart'), {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Critical',
            data: hotspotData.filter(h => h.quadrant === 'critical').map(h => ({ x: h.debtDensity, y: h.churnScore, file: h.file, count: h.debtCount })),
            backgroundColor: 'rgba(155, 44, 44, 0.7)',
            pointRadius: 8
          },
          {
            label: 'Refactor',
            data: hotspotData.filter(h => h.quadrant === 'refactor').map(h => ({ x: h.debtDensity, y: h.churnScore, file: h.file, count: h.debtCount })),
            backgroundColor: 'rgba(181, 131, 11, 0.7)',
            pointRadius: 6
          },
          {
            label: 'Monitor',
            data: hotspotData.filter(h => h.quadrant === 'monitor').map(h => ({ x: h.debtDensity, y: h.churnScore, file: h.file, count: h.debtCount })),
            backgroundColor: 'rgba(13, 79, 79, 0.7)',
            pointRadius: 5
          },
          {
            label: 'Stable',
            data: hotspotData.filter(h => h.quadrant === 'stable').map(h => ({ x: h.debtDensity, y: h.churnScore, file: h.file, count: h.debtCount })),
            backgroundColor: 'rgba(45, 106, 79, 0.7)',
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: { display: true, text: 'Churn vs Debt Density (Click to filter)', font: { family: 'Space Grotesk', weight: 600 } },
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const point = ctx.raw;
                return point.file.split(/[\\\\/]/).slice(-2).join('/') + ' (' + point.count + ' issues)';
              }
            }
          }
        },
        scales: {
          x: { 
            title: { display: true, text: 'Debt Density (issues/100 LOC)' },
            min: 0
          },
          y: { 
            title: { display: true, text: 'Churn Score' },
            min: 0, max: 100
          }
        },
        onClick: (e, elements) => {
          if (elements.length > 0) {
            const datasetIndex = elements[0].datasetIndex;
            const quadrants = ['critical', 'refactor', 'monitor', 'stable'];
            filterByQuadrant(quadrants[datasetIndex]);
          }
        }
      }
    });

    // ============================================
    // DEBT EXPLORER - Enhanced Filtering & Virtual Scrolling
    // ============================================
    const debtData = ${JSON.stringify(itemsWithSubtype)};
    const hotspotQuadrantMap = new Map(hotspotData.map(h => [h.file, h]));
    
    // Debt Themes mapping (declare BEFORE using it)
    const debtThemes = ${JSON.stringify(Object.fromEntries(Object.entries(DEBT_THEMES).map(([k, v]) => [k, v.subtypes])))};
    
    // Code Snippets for inline preview (base64 encoded)
    const codeSnippets = new Map(${JSON.stringify(Array.from(codeSnippets.entries()))});
    
    // Drift analysis data for temporal highlighting
    const driftData = new Map(${JSON.stringify(Array.from(driftMap.entries()).map(([k, v]) => [k, v]))});
    
    // Enrich debt data with quadrant, density, theme, and drift info
    debtData.forEach(item => {
      const hotspot = hotspotQuadrantMap.get(item.file);
      item.quadrant = hotspot?.quadrant || 'stable';
      item.debtDensity = hotspot?.debtDensity?.toFixed(2) || '0.00';
      // Calculate theme for this item
      item.theme = Object.entries(debtThemes).find(([key, subtypes]) => 
        subtypes.some(s => item.subtype?.includes(s) || item.description?.includes(s))
      )?.[0] || 'OTHER';
      // Add drift info
      const drift = driftData.get(item.fingerprint);
      item.isLegacy = drift?.isLegacy || false;
      item.isFresh = drift?.isFresh || false;
      item.daysSinceIntroduction = drift?.daysSinceIntroduction || 0;
    });
    
    let currentSort = { column: null, direction: 'asc' };
    let filteredData = [...debtData];
    let currentPage = 0;
    const PAGE_SIZE = 100;
    
    // Severity/Status order for sorting
    const severityOrder = { 'CRITICAL': 0, 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3, 'INFO': 4 };
    const statusOrder = { 'IDENTIFIED': 0, 'REMEDIATING': 1, 'WAIVED': 2, 'RESOLVED': 3 };
    
    // Get waiver status color
    function getWaiverStatus(item) {
      if (!item.waiver) return { class: '', label: '' };
      const expiry = new Date(item.waiver.ttl);
      const now = new Date();
      const daysUntilExpiry = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
      
      if (daysUntilExpiry < 0) return { class: 'red', label: 'EXPIRED' };
      if (daysUntilExpiry <= 7) return { class: 'yellow', label: 'EXPIRING' };
      return { class: 'green', label: 'ACTIVE' };
    }

    function sortTable(column) {
      if (currentSort.column === column) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
      } else {
        currentSort.column = column;
        currentSort.direction = 'asc';
      }
      
      document.querySelectorAll('.sortable').forEach(th => {
        th.classList.remove('asc', 'desc');
        if (th.dataset.sort === column) {
          th.classList.add(currentSort.direction);
        }
      });
      
      filteredData.sort((a, b) => {
        let aVal = a[column];
        let bVal = b[column];
        
        if (column === 'severity') {
          aVal = severityOrder[aVal] ?? 99;
          bVal = severityOrder[bVal] ?? 99;
        } else if (column === 'status') {
          aVal = statusOrder[aVal] ?? 99;
          bVal = statusOrder[bVal] ?? 99;
        } else if (column === 'churnScore' || column === 'debtDensity') {
          aVal = Number(aVal) || 0;
          bVal = Number(bVal) || 0;
        } else {
          aVal = String(aVal || '').toLowerCase();
          bVal = String(bVal || '').toLowerCase();
        }
        
        if (aVal < bVal) return currentSort.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return currentSort.direction === 'asc' ? 1 : -1;
        return 0;
      });
      
      currentPage = 0;
      renderDebtTable();
    }
    
    function filterDebt() {
      const severity = document.getElementById('filterSeverity').value;
      const type = document.getElementById('filterType').value;
      const subtype = document.getElementById('filterSubtype').value;
      const theme = document.getElementById('filterTheme')?.value || '';
      const status = document.getElementById('filterStatus').value;
      const quadrant = document.getElementById('filterQuadrant')?.value || '';
      const searchRaw = document.getElementById('filterSearch').value;
      const isRegex = document.getElementById('regexToggle')?.checked || false;

      filteredData = debtData.filter(item => {
        if (severity && item.severity !== severity) return false;
        if (type && item.type !== type) return false;
        if (subtype && item.subtype !== subtype) return false;
        if (status === 'NOT_RESOLVED' && item.status === 'RESOLVED') return false;
        if (status && status !== 'NOT_RESOLVED' && item.status !== status) return false;
        if (quadrant && item.quadrant !== quadrant) return false;
        
        // Theme filter
        if (theme && debtThemes[theme]) {
          if (!debtThemes[theme].some(s => item.subtype?.includes(s) || item.description?.includes(s))) {
            return false;
          }
        }
        
        // Search filter (supports RegEx)
        if (searchRaw) {
          try {
            if (isRegex) {
              const regex = new RegExp(searchRaw, 'i');
              if (!regex.test(item.file) && !regex.test(item.description)) return false;
            } else {
              const search = searchRaw.toLowerCase();
              if (!item.file.toLowerCase().includes(search) && !item.description.toLowerCase().includes(search)) return false;
            }
          } catch (e) {
            // Invalid regex, fall back to substring search
            const search = searchRaw.toLowerCase();
            if (!item.file.toLowerCase().includes(search) && !item.description.toLowerCase().includes(search)) return false;
          }
        }
        
        return true;
      });
      
      if (currentSort.column) {
        const col = currentSort.column;
        const dir = currentSort.direction;
        currentSort.column = null;
        sortTable(col);
        if (dir === 'desc') sortTable(col);
      }
      
      currentPage = 0;
      renderDebtTable();
      updatePaginationInfo();
    }

    function renderDebtTable() {
      const start = currentPage * PAGE_SIZE;
      const end = start + PAGE_SIZE;
      const pageItems = filteredData.slice(start, end);
      
      const tbody = document.getElementById('debtTableBody');
      tbody.innerHTML = pageItems.map(item => {
        const subtypeClass = ['CASING_VIOLATION','VOCABULARY_DEBT','MISSING_PLURALIZATION','ORPHANED_FOREIGN_KEY','INCONSISTENT_SCHEMA','TRUNCATED_NAME'].includes(item.subtype) ? 'subtype-SCHEMA'
          : ['SQL_INJECTION','HARDCODED_SECRET','XSS_RISK','SHELL_INJECTION','PATH_TRAVERSAL'].includes(item.subtype) ? 'subtype-SECURITY'
          : ['N_PLUS_ONE','N+1_QUERY','SYNC_IN_ASYNC','MEMORY_LEAK'].includes(item.subtype) ? 'subtype-PERFORMANCE'
          : '';
        const waiver = getWaiverStatus(item);
        const shortFile = item.file.split(/[\\\\/]/).slice(-2).join('/');
        
        const quadrantColors = { critical: '#9B2C2C', refactor: '#C65D3B', monitor: '#2563EB', stable: '#2D6A4F' };
        const quadrantIcons = { critical: '🔴', refactor: '🟠', monitor: '🔵', stable: '🟢' };
        const themeIcons = { DATA_INTEGRITY: '📐', SECURITY_PERIMETER: '🔐', OPERATIONAL_RISK: '⚡', CODE_QUALITY: '🧩', TESTING: '🧪', DOCUMENTATION: '📝', OTHER: '📦' };
        
        // Drift indicator (Fresh = new since baseline, Legacy = old)
        const driftBadge = item.isFresh ? '<span style="background: #C65D3B; color: white; padding: 1px 4px; border-radius: 2px; font-size: 0.55rem; margin-left: 4px;">NEW</span>'
          : item.isLegacy ? '<span style="background: #8A8A8A; color: white; padding: 1px 4px; border-radius: 2px; font-size: 0.55rem; margin-left: 4px;">OLD</span>'
          : '';
        
        return \`
        <tr class="debt-row" data-fingerprint="\${item.fingerprint}" style="\${item.isFresh ? 'background: rgba(198, 93, 59, 0.05);' : ''}">
          <td class="mono" title="\${item.file}" style="font-size: 0.75rem; max-width: 180px; overflow: hidden; text-overflow: ellipsis;">\${shortFile}\${driftBadge}</td>
          <td style="font-size: 0.7rem;">\${item.type}</td>
          <td><span class="subtype-badge \${subtypeClass}" style="font-size: 0.65rem;">\${item.subtype}</span></td>
          <td><span class="status-badge severity-\${item.severity}" style="font-size: 0.65rem;">\${item.severity}</span></td>
          <td><span class="status-badge" style="background: var(--color-bg-alt); color: var(--color-text); font-size: 0.65rem;">\${item.status}</span></td>
          <td style="font-size: 0.7rem;">\${themeIcons[item.theme] || '📦'} \${item.theme?.replace('_', ' ') || '—'}</td>
          <td>\${waiver.label ? \`<span class="waiver-status \${waiver.class}" style="font-size: 0.65rem;"><span class="waiver-status-dot"></span>\${waiver.label}</span>\` : '<span style="color: var(--color-text-muted);">—</span>'}</td>
          <td style="font-size: 0.7rem;">\${item.churnScore}</td>
          <td style="font-size: 0.7rem;"><span style="color: \${quadrantColors[item.quadrant]};">\${quadrantIcons[item.quadrant]} \${item.quadrant}</span></td>
          <td style="font-size: 0.7rem;">\${item.debtDensity}</td>
          <td>
            <button onclick="openActionSidebar('\${item.fingerprint}')" class="btn btn-secondary" style="padding: 2px 6px; font-size: 0.65rem;">🔍</button>
          </td>
        </tr>
      \`}).join('');
      
      updatePaginationInfo();
    }
    
    function updatePaginationInfo() {
      const start = currentPage * PAGE_SIZE + 1;
      const end = Math.min((currentPage + 1) * PAGE_SIZE, filteredData.length);
      document.getElementById('filteredCount').textContent = filteredData.length + ' items';
      document.getElementById('paginationInfo').textContent = \`Showing \${start}-\${end} of \${filteredData.length}\`;
      document.getElementById('prevBtn').disabled = currentPage === 0;
      document.getElementById('nextBtn').disabled = end >= filteredData.length;
    }
    
    function prevPage() {
      if (currentPage > 0) {
        currentPage--;
        renderDebtTable();
      }
    }
    
    function nextPage() {
      if ((currentPage + 1) * PAGE_SIZE < filteredData.length) {
        currentPage++;
        renderDebtTable();
      }
    }

    // ============================================
    // ACTION SIDEBAR
    // ============================================
    function openActionSidebar(fingerprint) {
      const item = debtData.find(d => d.fingerprint === fingerprint);
      if (!item) return;
      
      const sidebar = document.getElementById('actionSidebar');
      const overlay = document.querySelector('.action-sidebar-overlay');
      const waiver = getWaiverStatus(item);
      
      document.getElementById('sidebarTitle').textContent = item.subtype;
      document.getElementById('sidebarSubtitle').textContent = item.file;
      
      // Get code snippet if available (base64 encoded)
      const snippetBase64 = codeSnippets.get(item.fingerprint);
      const codeSnippet = snippetBase64 ? atob(snippetBase64) : null;
      
      // Drift info
      const driftInfo = item.isFresh ? '🆕 New since last baseline' 
                      : item.isLegacy ? '⏳ Legacy debt (30+ days old)' 
                      : \`📅 \${item.daysSinceIntroduction} days old\`;
      
      const content = document.getElementById('sidebarContent');
      content.innerHTML = \`
        <div style="margin-bottom: var(--space-lg);">
          <div style="display: flex; gap: var(--space-sm); flex-wrap: wrap; margin-bottom: var(--space-md);">
            <span class="status-badge severity-\${item.severity}">\${item.severity}</span>
            <span style="background: var(--color-bg-alt); padding: 4px 8px; border-radius: var(--radius-sm); font-size: 0.75rem;">\${item.status}</span>
            \${item.isFresh ? '<span style="background: #C65D3B; color: white; padding: 4px 8px; border-radius: var(--radius-sm); font-size: 0.75rem;">🆕 NEW</span>' : ''}
            \${item.isLegacy ? '<span style="background: #8A8A8A; color: white; padding: 4px 8px; border-radius: var(--radius-sm); font-size: 0.75rem;">⏳ LEGACY</span>' : ''}
            \${waiver.label ? \`<span class="waiver-status \${waiver.class}"><span class="waiver-status-dot"></span>\${waiver.label}</span>\` : ''}
          </div>
          
          <h4 style="font-weight: 600; margin-bottom: var(--space-sm);">📝 Description</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary); margin-bottom: var(--space-md);">\${item.description}</p>
          
          <div class="grid grid-2" style="gap: var(--space-sm); margin-bottom: var(--space-md);">
            <div style="background: var(--color-bg-alt); padding: var(--space-sm); border-radius: var(--radius-sm);">
              <p style="font-size: 0.625rem; color: var(--color-text-muted);">CHURN SCORE</p>
              <p style="font-size: 1.25rem; font-weight: 700;">\${item.churnScore}/100</p>
            </div>
            <div style="background: var(--color-bg-alt); padding: var(--space-sm); border-radius: var(--radius-sm);">
              <p style="font-size: 0.625rem; color: var(--color-text-muted);">DEBT DENSITY</p>
              <p style="font-size: 1.25rem; font-weight: 700;">\${item.debtDensity}</p>
            </div>
          </div>
          
          <p class="mono" style="font-size: 0.75rem; color: var(--color-text-muted);">
            Lines \${item.startLine}\${item.endLine ? '-' + item.endLine : ''} • Quadrant: \${item.quadrant} • \${driftInfo}
          </p>
        </div>
        
        \${codeSnippet ? \`
          <div style="margin-bottom: var(--space-lg);">
            <h4 style="font-weight: 600; margin-bottom: var(--space-sm);">💻 Code Preview</h4>
            <div style="background: #1E1E1E; border-radius: var(--radius-md); padding: var(--space-md); overflow-x: auto;">
              <pre style="margin: 0; font-family: 'IBM Plex Mono', monospace; font-size: 0.75rem; line-height: 1.5; color: #D4D4D4; white-space: pre-wrap; word-break: break-word;">\${codeSnippet.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/→/g, '<span style="color: #F44747; font-weight: bold;">→</span>')}</pre>
            </div>
            <p style="font-size: 0.625rem; color: var(--color-text-muted); margin-top: var(--space-xs);">
              Lines with <span style="color: #F44747;">→</span> indicate the issue location
            </p>
          </div>
        \` : ''}
        
        \${item.waiver ? \`
          <div style="background: rgba(181, 131, 11, 0.1); border: 1px solid rgba(181, 131, 11, 0.3); border-radius: var(--radius-md); padding: var(--space-md); margin-bottom: var(--space-lg);">
            <h4 style="font-weight: 600; color: #8B6914; margin-bottom: var(--space-sm);">📜 Waiver Details</h4>
            <p style="font-size: 0.875rem;"><strong>Approver:</strong> \${item.waiver.approver}</p>
            <p style="font-size: 0.875rem;"><strong>Expires:</strong> \${item.waiver.ttl}</p>
            <p style="font-size: 0.875rem;"><strong>Rationale:</strong> \${item.waiver.rationale}</p>
            \${item.waiver.ticketUrl ? \`<a href="\${item.waiver.ticketUrl}" target="_blank" style="font-size: 0.875rem; color: var(--color-primary);">🎫 View Ticket</a>\` : ''}
          </div>
        \` : ''}
        
        <div style="margin-bottom: var(--space-lg);">
          <h4 style="font-weight: 600; margin-bottom: var(--space-sm);">🔧 Quick Fix</h4>
          <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-bottom: var(--space-sm);">Copy remediation command to clipboard:</p>
          <button class="copy-btn" id="copyRemediate" onclick="copyToClipboard('npm run tdcs:remediate -- --id=\${item.fingerprint}', 'copyRemediate')">
            <span>📋</span>
            <code>npm run tdcs:remediate -- --id=\${item.fingerprint.substring(0, 12)}...</code>
          </button>
        </div>
        
        \${item.remediation ? \`
          <div style="background: rgba(45, 106, 79, 0.1); border: 1px solid rgba(45, 106, 79, 0.3); border-radius: var(--radius-md); padding: var(--space-md);">
            <h4 style="font-weight: 600; color: var(--color-success); margin-bottom: var(--space-sm);">✅ Remediation Plan</h4>
            <p style="font-size: 0.875rem; margin-bottom: var(--space-sm);">\${item.remediation.plan}</p>
            <p style="font-size: 0.75rem; color: var(--color-text-muted);">Estimated: \${item.remediation.estimatedEffort}</p>
            \${item.remediation.implementationSteps ? \`
              <ol style="margin-top: var(--space-sm); padding-left: var(--space-md); font-size: 0.875rem;">
                \${item.remediation.implementationSteps.map(s => \`<li style="margin-bottom: 4px;">\${s}</li>\`).join('')}
              </ol>
            \` : ''}
          </div>
        \` : \`
          <div style="background: var(--color-bg-alt); border-radius: var(--radius-md); padding: var(--space-md); text-align: center;">
            <p style="color: var(--color-text-muted); font-style: italic;">No remediation plan generated yet.</p>
            <button class="copy-btn" style="margin-top: var(--space-sm);" onclick="copyToClipboard('npm run tdcs:remediate -- --id=\${item.fingerprint}', this)">
              Generate Plan
            </button>
          </div>
        \`}
        
        <div style="margin-top: var(--space-lg); padding-top: var(--space-md); border-top: 1px solid var(--color-border);">
          <p class="mono" style="font-size: 0.625rem; color: var(--color-text-muted);">Fingerprint: \${item.fingerprint}</p>
        </div>
      \`;
      
      sidebar.classList.add('open');
      overlay.classList.add('open');
    }
    
    function closeActionSidebar() {
      document.getElementById('actionSidebar').classList.remove('open');
      document.querySelector('.action-sidebar-overlay').classList.remove('open');
    }
    
    function copyToClipboard(text, btnId) {
      navigator.clipboard.writeText(text).then(() => {
        const btn = typeof btnId === 'string' ? document.getElementById(btnId) : btnId;
        if (btn) {
          btn.classList.add('copied');
          setTimeout(() => btn.classList.remove('copied'), 2000);
        }
        showToast('Copied to clipboard!');
      });
    }
    
    function showToast(message) {
      const toast = document.getElementById('toast');
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }
    
    // ============================================
    // BI-DIRECTIONAL CHART FILTERING
    // ============================================
    function filterByQuadrant(quadrant) {
      document.getElementById('filterQuadrant').value = quadrant;
      filterDebt();
      showToast('Filtered to ' + quadrant + ' quadrant');
    }
    
    function filterByTheme(theme) {
      document.getElementById('filterTheme').value = theme;
      filterDebt();
      showToast('Filtered to ' + theme.replace('_', ' ') + ' theme');
    }
    
    function filterBySeverity(severity) {
      document.getElementById('filterSeverity').value = severity;
      filterDebt();
    }
    
    function filterBySubtype(subtype) {
      document.getElementById('filterSubtype').value = subtype;
      filterDebt();
    }

    function exportToCSV() {
      const headers = ['File', 'Subtype', 'Type', 'Severity', 'Status', 'Churn', 'Density', 'Quadrant', 'Lines', 'Description', 'Fingerprint', 'Waiver Status'];
      const rows = filteredData.map(item => {
        const waiver = getWaiverStatus(item);
        return [
          '"' + item.file.replace(/"/g, '""') + '"',
          item.subtype,
          item.type,
          item.severity,
          item.status,
          item.churnScore,
          item.debtDensity,
          item.quadrant,
          item.startLine + (item.endLine ? '-' + item.endLine : ''),
          '"' + (item.description || '').replace(/"/g, '""') + '"',
          item.fingerprint,
          waiver.label || 'None'
        ];
      });
      const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'debt-export-' + new Date().toISOString().split('T')[0] + '.csv';
      link.click();
      showToast('CSV exported successfully!');
    }

    function clearFilters() {
      document.getElementById('filterSeverity').value = '';
      document.getElementById('filterType').value = '';
      document.getElementById('filterSubtype').value = '';
      document.getElementById('filterTheme').value = '';
      document.getElementById('filterStatus').value = 'NOT_RESOLVED';
      document.getElementById('filterQuadrant').value = '';
      document.getElementById('filterSearch').value = '';
      if (document.getElementById('regexToggle')) document.getElementById('regexToggle').checked = false;
      currentSort = { column: null, direction: 'asc' };
      document.querySelectorAll('.sortable').forEach(th => th.classList.remove('asc', 'desc'));
      filterDebt();
    }

    // Attach filter listeners
    ['filterSeverity', 'filterType', 'filterSubtype', 'filterTheme', 'filterStatus', 'filterQuadrant'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', filterDebt);
    });
    document.getElementById('filterSearch').addEventListener('input', filterDebt);
    if (document.getElementById('regexToggle')) {
      document.getElementById('regexToggle').addEventListener('change', filterDebt);
    }

    // Initialize table on page load with NOT_RESOLVED filter
    document.addEventListener('DOMContentLoaded', function() {
      document.getElementById('filterStatus').value = 'NOT_RESOLVED';
      filterDebt();
      renderDebtTable();
    });
    
    // Also run immediately in case DOMContentLoaded already fired
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      document.getElementById('filterStatus').value = 'NOT_RESOLVED';
      filterDebt();
      renderDebtTable();
    }
  </script>
</body>
</html>`;
  }

  /**
   * Generate summary cards
   */
  private generateSummaryCards(stats: ReturnType<DebtRegistry['getStats']>, baseline: BaselineMetrics | null): string {
    const criticalCount = stats.bySeverity.CRITICAL || 0;
    const highCount = stats.bySeverity.HIGH || 0;
    const remediatingCount = stats.byStatus.REMEDIATING || 0;
    const resolvedCount = stats.byStatus.RESOLVED || 0;

    // baseline parameter reserved for future trend comparison display
    void baseline;

    return `
      <div class="summary-card critical">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <p class="label">Critical Issues</p>
            <p class="value" style="color: var(--color-critical);">${criticalCount}</p>
          </div>
          <div style="font-size: 2rem;">🚨</div>
        </div>
        ${criticalCount > 0 ? '<p class="pulse" style="font-size: 0.75rem; color: var(--color-critical); margin-top: var(--space-sm);">Requires immediate action</p>' : ''}
      </div>
      
      <div class="summary-card high">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <p class="label">High Priority</p>
            <p class="value" style="color: var(--color-accent);">${highCount}</p>
          </div>
          <div style="font-size: 2rem;">⚠️</div>
        </div>
      </div>
      
      <div class="summary-card primary">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <p class="label">In Remediation</p>
            <p class="value" style="color: var(--color-primary);">${remediatingCount}</p>
          </div>
          <div style="font-size: 2rem;">🔧</div>
        </div>
      </div>
      
      <div class="summary-card success">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <p class="label">Resolved</p>
            <p class="value" style="color: var(--color-success);">${resolvedCount}</p>
          </div>
          <div style="font-size: 2rem;">✅</div>
        </div>
      </div>
    `;
  }

  /**
   * Generate hotspot cards with heat coloring
   */
  private generateHotspotCards(hotspots: Array<{ file: string; debtCount: number; totalChurn: number }>): string {
    if (!hotspots || hotspots.length === 0) {
      return '<p style="color: var(--color-text-muted); text-align: center; padding: var(--space-lg);">No hotspots detected yet. Run a scan first.</p>';
    }

    const maxChurn = Math.max(...hotspots.map(h => h.totalChurn), 1);

    return hotspots.slice(0, 9).map((hotspot, i) => {
      const heatIntensity = Math.min((hotspot.totalChurn / maxChurn) * 100, 100);
      const borderColor = heatIntensity > 75 ? 'var(--color-critical)' 
                        : heatIntensity > 50 ? 'var(--color-accent)'
                        : heatIntensity > 25 ? 'var(--color-warning)'
                        : 'var(--color-success)';
      const bgColor = heatIntensity > 75 ? 'rgba(198, 93, 59, 0.1)' 
                    : heatIntensity > 50 ? 'rgba(198, 93, 59, 0.05)'
                    : heatIntensity > 25 ? 'rgba(181, 131, 11, 0.05)'
                    : 'rgba(45, 106, 79, 0.05)';
      const shortFile = hotspot.file.split(/[\\\\/]/).slice(-2).join('/');

      return `
        <div class="hotspot-cell" style="background: ${bgColor}; border-left: 3px solid ${borderColor}; padding: var(--space-md); cursor: pointer;" onclick="document.getElementById('filterSearch').value='${hotspot.file}'; filterDebt();">
          <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-sm);">
            <span style="font-weight: 600; color: var(--color-text);">#${i + 1}</span>
            <span style="font-size: 0.75rem; color: var(--color-text-secondary);">${hotspot.debtCount} issues</span>
          </div>
          <p class="mono" style="font-size: 0.75rem; color: var(--color-text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${hotspot.file}">${shortFile}</p>
          <div style="margin-top: var(--space-sm); display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 0.75rem; color: var(--color-text-muted);">Churn: ${hotspot.totalChurn}</span>
            <div style="width: 60px; height: 6px; background: var(--color-border); border-radius: 3px; overflow: hidden;">
              <div style="height: 100%; background: ${borderColor}; width: ${heatIntensity}%;"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  /**
   * Generate critical items section
   */
  private generateCriticalItemsSection(items: DebtItem[]): string {
    const critical = items.filter(i => i.severity === 'CRITICAL' && i.status !== 'RESOLVED');
    
    if (critical.length === 0) return '';

    return `
      <section style="margin-bottom: var(--space-lg);">
        <div style="background: linear-gradient(135deg, rgba(155, 44, 44, 0.08), rgba(155, 44, 44, 0.03)); border: 1px solid rgba(155, 44, 44, 0.3); border-radius: var(--radius-md); padding: var(--space-lg); border-left: 4px solid var(--color-error);">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--color-error); margin-bottom: var(--space-md); display: flex; align-items: center; gap: var(--space-sm);">🚨 Critical Items Requiring Immediate Action</h2>
          <div style="display: flex; flex-direction: column; gap: var(--space-md);">
            ${critical.slice(0, 5).map(item => `
              <div style="background: white; border: 1px solid rgba(155, 44, 44, 0.2); border-radius: var(--radius-sm); padding: var(--space-md);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: var(--space-md);">
                  <div style="flex: 1;">
                    <p class="mono" style="font-size: 0.875rem; color: var(--color-text);">${item.file}</p>
                    <p style="color: var(--color-error); margin-top: var(--space-xs);">${item.description}</p>
                    <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: var(--space-sm);">Lines ${item.startLine}-${item.endLine || item.startLine} | Churn: ${item.churnScore}/100</p>
                  </div>
                  <span class="status-badge severity-CRITICAL">CRITICAL</span>
                </div>
                ${item.remediation ? `
                  <div style="margin-top: var(--space-sm); padding-top: var(--space-sm); border-top: 1px solid var(--color-border);">
                    <p style="font-size: 0.875rem; color: var(--color-text-muted);"><strong style="color: var(--color-primary);">Remediation:</strong> ${item.remediation.plan}</p>
                    <p style="font-size: 0.75rem; color: var(--color-text-muted);">Estimated: ${item.remediation.estimatedEffort}</p>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
          ${critical.length > 5 ? `<p style="color: var(--color-error); font-size: 0.875rem; margin-top: var(--space-md);">+ ${critical.length - 5} more critical items. See Debt Explorer below.</p>` : ''}
        </div>
      </section>
    `;
  }

  /**
   * Generate quadrant hotspot list for the scatter plot section
   */
  private generateQuadrantHotspotList(hotspots: HotspotQuadrant[]): string {
    const criticalHotspots = hotspots.filter(h => h.quadrant === 'critical').slice(0, 10);
    
    if (criticalHotspots.length === 0) {
      return `<p style="color: var(--color-text-muted); padding: var(--space-md); text-align: center;">
        ✅ No critical hotspots! All files are in healthy quadrants.
      </p>`;
    }
    
    return criticalHotspots.map((hotspot, i) => {
      const shortFile = hotspot.file.split(/[\\/]/).slice(-2).join('/');
      return `
        <div style="background: rgba(155, 44, 44, 0.08); border: 1px solid rgba(155, 44, 44, 0.2); border-radius: var(--radius-sm); padding: var(--space-sm); cursor: pointer;" 
             onclick="document.getElementById('filterSearch').value='${hotspot.file}'; filterDebt();">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div style="flex: 1; min-width: 0;">
              <p class="mono" style="font-size: 0.75rem; color: var(--color-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${hotspot.file}">#${i + 1} ${shortFile}</p>
              <div style="display: flex; gap: var(--space-md); margin-top: 4px;">
                <span style="font-size: 0.625rem; color: var(--color-error);">🔥 ${hotspot.debtCount} issues</span>
                <span style="font-size: 0.625rem; color: var(--color-text-muted);">Churn: ${hotspot.churnScore.toFixed(0)}</span>
                <span style="font-size: 0.625rem; color: var(--color-text-muted);">Density: ${hotspot.debtDensity.toFixed(2)}</span>
              </div>
            </div>
            <span style="font-size: 0.625rem; background: var(--color-error); color: white; padding: 2px 6px; border-radius: var(--radius-sm);">CRITICAL</span>
          </div>
        </div>
      `;
    }).join('');
  }

  /**
   * Generate debt theme cards
   */
  private generateDebtThemeCards(debtByTheme: Map<string, { theme: typeof DEBT_THEMES[keyof typeof DEBT_THEMES]; items: DebtItem[] }>): string {
    return Array.from(debtByTheme.entries())
      .filter(([_, data]) => data.items.length > 0)
      .map(([key, data]) => {
        const { theme, items } = data;
        const activeCount = items.filter(i => i.status !== 'RESOLVED').length;
        
        return `
          <div class="theme-card" style="border-left: 4px solid ${theme.color};" onclick="filterByTheme('${key}')">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-sm);">
              <span style="font-size: 1.5rem;">${theme.icon}</span>
              <span style="font-size: 1.5rem; font-weight: 700; color: ${theme.color};">${activeCount}</span>
            </div>
            <p style="font-size: 0.875rem; font-weight: 600; color: var(--color-text);">${theme.name}</p>
            <p style="font-size: 0.625rem; color: var(--color-text-muted);">${items.length} total • ${activeCount} active</p>
          </div>
        `;
      }).join('');
  }

  /**
   * Generate expired waivers section
   */
  private generateExpiredWaiversSection(): string {
    const expired = this.registry.getExpiredWaivers();
    
    if (expired.length === 0) return '';

    return `
      <section style="margin-bottom: var(--space-lg);">
        <div style="background: linear-gradient(135deg, rgba(181, 131, 11, 0.08), rgba(181, 131, 11, 0.03)); border: 1px solid rgba(181, 131, 11, 0.3); border-radius: var(--radius-md); padding: var(--space-lg); border-left: 4px solid var(--color-warning);">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: #8B6914; margin-bottom: var(--space-md);">⏰ Expired Waivers - Audit Risk</h2>
          <p style="color: #A67C00; font-size: 0.875rem; margin-bottom: var(--space-md);">These waivers have expired and require immediate renewal or resolution for SOC 2 compliance.</p>
          <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
            ${expired.map(item => `
              <div style="background: white; border: 1px solid rgba(181, 131, 11, 0.2); border-radius: var(--radius-sm); padding: var(--space-sm); display: flex; align-items: center; justify-content: space-between;">
                <div>
                  <p class="mono" style="font-size: 0.875rem; color: var(--color-text);">${item.file}</p>
                  <p style="color: #A67C00; font-size: 0.875rem;">${item.description}</p>
                </div>
                <div style="text-align: right;">
                  <p style="font-size: 0.875rem; color: var(--color-text-muted);">Expired: ${item.waiver?.ttl}</p>
                  <p style="font-size: 0.75rem; color: var(--color-text-muted);">Approver: ${item.waiver?.approver}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Generate category cards showing counts for each issue category
   */
  private generateCategoryCards(items: DebtItem[]): string {
    const categories = [
      { name: 'Schema', icon: '📐', bg: 'rgba(123, 94, 167, 0.1)', border: 'rgba(123, 94, 167, 0.3)', text: '#5B3E87', patterns: SCHEMA_SUBTYPES },
      { name: 'Security', icon: '🔐', bg: 'rgba(155, 44, 44, 0.1)', border: 'rgba(155, 44, 44, 0.3)', text: '#9B2C2C', patterns: SECURITY_SUBTYPES },
      { name: 'Performance', icon: '⚡', bg: 'rgba(198, 93, 59, 0.1)', border: 'rgba(198, 93, 59, 0.3)', text: '#C65D3B', patterns: PERFORMANCE_SUBTYPES },
      { name: 'Testing', icon: '🧪', bg: 'rgba(13, 79, 79, 0.1)', border: 'rgba(13, 79, 79, 0.3)', text: '#0D4F4F', patterns: ['LOW_COVERAGE', 'UNTESTED', 'MISSING_TEST'] },
      { name: 'Complexity', icon: '🧩', bg: 'rgba(181, 131, 11, 0.1)', border: 'rgba(181, 131, 11, 0.3)', text: '#8B6914', patterns: ['COGNITIVE_COMPLEXITY', 'GOD_FUNCTION', 'GOD_FILE'] },
      { name: 'Documentation', icon: '📝', bg: 'rgba(92, 92, 92, 0.1)', border: 'rgba(92, 92, 92, 0.3)', text: '#5C5C5C', patterns: ['MISSING_JSDOC', 'MISSING_DOCSTRING', 'MAGIC_NUMBER'] }
    ];

    return categories.map(cat => {
      const count = items.filter(i => {
        const subtype = this.extractSubtype(i);
        return cat.patterns.some(p => subtype.includes(p) || i.description.includes(p));
      }).length;

      if (count === 0) return '';

      return `
        <div style="background: ${cat.bg}; border: 1px solid ${cat.border}; border-radius: var(--radius-md); padding: var(--space-md); text-align: center; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;" 
             onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)';"
             onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';"
             onclick="document.getElementById('filterSearch').value='${cat.patterns[0]}'; filterDebt();">
          <div style="font-size: 1.5rem;">${cat.icon}</div>
          <div style="font-size: 1.25rem; font-weight: 700; color: ${cat.text};">${count}</div>
          <div style="font-size: 0.75rem; color: ${cat.text};">${cat.name}</div>
        </div>
      `;
    }).join('');
  }

  /**
   * Generate dedicated schema standardization section
   */
  private generateSchemaSection(items: DebtItem[]): string {
    const schemaItems = items.filter(i => {
      const subtype = this.extractSubtype(i);
      return SCHEMA_SUBTYPES.some(s => subtype.includes(s));
    });

    if (schemaItems.length === 0) return '';

    // Group by subtype
    const bySubtype = new Map<string, DebtItem[]>();
    for (const item of schemaItems) {
      const subtype = this.extractSubtype(item);
      const existing = bySubtype.get(subtype) || [];
      existing.push(item);
      bySubtype.set(subtype, existing);
    }

    return `
      <section style="margin-bottom: var(--space-lg);">
        <div style="background: linear-gradient(135deg, rgba(123, 94, 167, 0.08), rgba(123, 94, 167, 0.03)); border: 1px solid rgba(123, 94, 167, 0.3); border-radius: var(--radius-md); padding: var(--space-lg); border-left: 4px solid #7B5EA7;">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: #5B3E87; margin-bottom: var(--space-md);">📐 Schema Standardization Issues (${schemaItems.length})</h2>
          <p style="color: #7B5EA7; font-size: 0.875rem; margin-bottom: var(--space-md);">Vocabulary and naming consistency issues that need standardization across SQL, Python, and TypeScript layers.</p>
          <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: var(--space-sm); margin-bottom: var(--space-md);">
            ${Array.from(bySubtype.entries()).map(([subtype, items]) => `
              <div style="background: white; border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center; border: 1px solid rgba(123, 94, 167, 0.2);">
                <div style="font-size: 1.125rem; font-weight: 700; color: #5B3E87;">${items.length}</div>
                <div style="font-size: 0.625rem; color: #7B5EA7;">${subtype.replace(/_/g, ' ')}</div>
              </div>
            `).join('')}
          </div>
          <div style="display: flex; flex-direction: column; gap: var(--space-xs); max-height: 15rem; overflow-y: auto;">
            ${schemaItems.slice(0, 10).map(item => `
              <div style="background: white; border: 1px solid rgba(123, 94, 167, 0.2); border-radius: var(--radius-sm); padding: var(--space-sm); display: flex; align-items: center; justify-content: space-between;">
                <div style="flex: 1; min-width: 0;">
                  <p class="mono" style="font-size: 0.75rem; color: var(--color-text);">${item.file.split(/[\\/]/).slice(-2).join('/')}</p>
                  <p style="color: #5B3E87; font-size: 0.875rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.description}</p>
                </div>
                <span class="subtype-badge subtype-SCHEMA" style="margin-left: var(--space-sm); flex-shrink: 0;">${this.extractSubtype(item)}</span>
              </div>
            `).join('')}
          </div>
          ${schemaItems.length > 10 ? `<p style="color: #5B3E87; font-size: 0.875rem; margin-top: var(--space-sm);">+ ${schemaItems.length - 10} more schema issues. Filter by subtype in Debt Explorer.</p>` : ''}
        </div>
      </section>
    `;
  }

  /**
   * Generate dedicated security section with area breakdown and false positive analysis
   */
  private generateSecuritySection(items: DebtItem[]): string {
    const securityItems = items.filter(i => {
      const subtype = this.extractSubtype(i);
      return SECURITY_SUBTYPES.some(s => subtype.includes(s) || i.description.toLowerCase().includes(s.toLowerCase().replace(/_/g, ' ')));
    });

    if (securityItems.length === 0) return '';

    // Group by severity
    const critical = securityItems.filter(i => i.severity === 'CRITICAL');
    const high = securityItems.filter(i => i.severity === 'HIGH');

    // Group by area (backend vs frontend vs scripts)
    const backendItems = securityItems.filter(i => 
      i.file.toLowerCase().includes('backend') || 
      i.file.toLowerCase().includes('.py')
    );
    const frontendItems = securityItems.filter(i => 
      (i.file.toLowerCase().includes('frontend') || 
       i.file.toLowerCase().includes('.tsx') || 
       i.file.toLowerCase().includes('.jsx')) &&
      !i.file.toLowerCase().includes('backend')
    );
    const scriptItems = securityItems.filter(i => 
      i.file.toLowerCase().includes('scripts') ||
      i.file.toLowerCase().includes('seed')
    );
    const adminItems = securityItems.filter(i => 
      i.file.toLowerCase().includes('admin') &&
      !i.file.toLowerCase().includes('backend')
    );
    const mobileItems = securityItems.filter(i => 
      i.file.toLowerCase().includes('mobile')
    );

    // True positives are typically in backend/scripts with f-string or execute patterns
    const likelyTruePositives = securityItems.filter(i => 
      (i.file.includes('backend') || i.file.includes('scripts')) &&
      (i.description.includes('f-string') || i.description.includes('execute'))
    );
    
    // Frontend SQL injection warnings are usually false positives (template literals)
    const likelyFalsePositives = frontendItems.filter(i => 
      i.description.includes('SQL injection') || 
      this.extractSubtype(i).includes('SQL_INJECTION')
    );

    return `
      <section style="margin-bottom: var(--space-lg);">
        <div style="background: linear-gradient(135deg, rgba(155, 44, 44, 0.08), rgba(155, 44, 44, 0.03)); border: 1px solid rgba(155, 44, 44, 0.3); border-radius: var(--radius-md); padding: var(--space-lg); border-left: 4px solid var(--color-error);">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--color-error); margin-bottom: var(--space-md);">🔐 Security Vulnerability Analysis (${securityItems.length})</h2>
          <p style="color: #9B2C2C; font-size: 0.875rem; margin-bottom: var(--space-md);">Security vulnerabilities detected across the codebase. Backend issues require priority attention.</p>
          
          <!-- Severity Breakdown -->
          <div class="grid" style="grid-template-columns: repeat(2, 1fr); gap: var(--space-sm); margin-bottom: var(--space-md);">
            <div style="background: white; border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center; border: 1px solid rgba(155, 44, 44, 0.3);">
              <div style="font-size: 1.5rem; font-weight: 700; color: var(--color-error);">${critical.length}</div>
              <div style="font-size: 0.875rem; color: #9B2C2C;">CRITICAL</div>
            </div>
            <div style="background: white; border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center; border: 1px solid rgba(198, 93, 59, 0.3);">
              <div style="font-size: 1.5rem; font-weight: 700; color: var(--color-accent);">${high.length}</div>
              <div style="font-size: 0.875rem; color: #C65D3B;">HIGH</div>
            </div>
          </div>

          <!-- Area Breakdown -->
          <div style="margin-bottom: var(--space-md);">
            <h3 style="font-size: 1rem; font-weight: 600; color: var(--color-text); margin-bottom: var(--space-sm);">📊 By Codebase Area</h3>
            <div class="grid" style="grid-template-columns: repeat(5, 1fr); gap: var(--space-xs);">
              <div style="background: ${backendItems.length > 0 ? 'rgba(155, 44, 44, 0.15)' : 'rgba(45, 106, 79, 0.1)'}; border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center;">
                <div style="font-size: 1.125rem; font-weight: 700; color: ${backendItems.length > 0 ? '#9B2C2C' : '#2D6A4F'};">🐍 ${backendItems.length}</div>
                <div style="font-size: 0.625rem; color: var(--color-text-muted);">Backend (Python)</div>
                <div style="font-size: 0.5rem; color: ${backendItems.length > 0 ? '#9B2C2C' : '#2D6A4F'}; margin-top: 2px;">${backendItems.length > 0 ? '⚠️ REVIEW' : '✓ OK'}</div>
              </div>
              <div style="background: ${scriptItems.length > 0 ? 'rgba(181, 131, 11, 0.15)' : 'rgba(45, 106, 79, 0.1)'}; border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center;">
                <div style="font-size: 1.125rem; font-weight: 700; color: ${scriptItems.length > 0 ? '#8B6914' : '#2D6A4F'};">📜 ${scriptItems.length}</div>
                <div style="font-size: 0.625rem; color: var(--color-text-muted);">Scripts</div>
                <div style="font-size: 0.5rem; color: ${scriptItems.length > 0 ? '#8B6914' : '#2D6A4F'}; margin-top: 2px;">${scriptItems.length > 0 ? '⚠️ REVIEW' : '✓ OK'}</div>
              </div>
              <div style="background: rgba(92, 92, 92, 0.08); border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center;">
                <div style="font-size: 1.125rem; font-weight: 700; color: var(--color-text-muted);">⚛️ ${frontendItems.length}</div>
                <div style="font-size: 0.625rem; color: var(--color-text-muted);">Frontend (TS)</div>
                <div style="font-size: 0.5rem; color: var(--color-text-muted); margin-top: 2px;">Likely False+</div>
              </div>
              <div style="background: rgba(92, 92, 92, 0.08); border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center;">
                <div style="font-size: 1.125rem; font-weight: 700; color: var(--color-text-muted);">🛠️ ${adminItems.length}</div>
                <div style="font-size: 0.625rem; color: var(--color-text-muted);">Admin</div>
                <div style="font-size: 0.5rem; color: var(--color-text-muted); margin-top: 2px;">Likely False+</div>
              </div>
              <div style="background: rgba(92, 92, 92, 0.08); border-radius: var(--radius-sm); padding: var(--space-sm); text-align: center;">
                <div style="font-size: 1.125rem; font-weight: 700; color: var(--color-text-muted);">📱 ${mobileItems.length}</div>
                <div style="font-size: 0.625rem; color: var(--color-text-muted);">Mobile</div>
                <div style="font-size: 0.5rem; color: var(--color-text-muted); margin-top: 2px;">Likely False+</div>
              </div>
            </div>
          </div>

          <!-- True vs False Positive Analysis -->
          <div style="background: rgba(255,255,255,0.5); border-radius: var(--radius-sm); padding: var(--space-md); margin-bottom: var(--space-md);">
            <h3 style="font-size: 1rem; font-weight: 600; color: var(--color-text); margin-bottom: var(--space-sm);">🎯 Triage Analysis</h3>
            <div class="grid" style="grid-template-columns: repeat(2, 1fr); gap: var(--space-md);">
              <div style="border-left: 3px solid var(--color-error); padding-left: var(--space-sm);">
                <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-error);">${likelyTruePositives.length}</div>
                <div style="font-size: 0.875rem; color: var(--color-text);">Likely True Positives</div>
                <div style="font-size: 0.75rem; color: var(--color-text-muted);">Backend f-string/execute patterns</div>
              </div>
              <div style="border-left: 3px solid var(--color-text-muted); padding-left: var(--space-sm);">
                <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-text-muted);">${likelyFalsePositives.length}</div>
                <div style="font-size: 0.875rem; color: var(--color-text);">Likely False Positives</div>
                <div style="font-size: 0.75rem; color: var(--color-text-muted);">Frontend template literals</div>
              </div>
            </div>
          </div>

          <!-- Priority Backend Issues -->
          <h3 style="font-size: 1rem; font-weight: 600; color: var(--color-text); margin-bottom: var(--space-sm);">🚨 Priority: Backend Security Issues</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-xs); max-height: 15rem; overflow-y: auto;">
            ${backendItems.slice(0, 10).map(item => `
              <div style="background: white; border: 1px solid rgba(155, 44, 44, 0.2); border-radius: var(--radius-sm); padding: var(--space-sm); display: flex; align-items: center; justify-content: space-between;">
                <div style="flex: 1; min-width: 0;">
                  <p class="mono" style="font-size: 0.75rem; color: var(--color-text);">${item.file.split(/[\\/]/).slice(-2).join('/')}:${item.startLine}</p>
                  <p style="color: var(--color-error); font-size: 0.875rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.description}</p>
                </div>
                <span class="status-badge severity-${item.severity}" style="flex-shrink: 0;">${item.severity}</span>
              </div>
            `).join('')}
          </div>
          ${backendItems.length > 10 ? `<p style="color: var(--color-error); font-size: 0.875rem; margin-top: var(--space-sm);">+ ${backendItems.length - 10} more backend security issues.</p>` : ''}
          ${securityItems.length > 10 ? `<p style="color: var(--color-text-muted); font-size: 0.75rem; margin-top: var(--space-xs);">Total: ${securityItems.length} security findings. Filter by subtype in Debt Explorer.</p>` : ''}
        </div>
      </section>
    `;
  }

  /**
   * ============================================
   * MISSION CONTROL - Grouped Refactor Missions
   * ============================================
   */
  private generateMissionControlSection(missions: RefactorMission[]): string {
    if (missions.length === 0) return '';

    const priorityColors: Record<string, string> = {
      critical: 'var(--color-error)',
      high: 'var(--color-accent)',
      medium: 'var(--color-warning)',
      low: 'var(--color-success)'
    };

    const priorityBg: Record<string, string> = {
      critical: 'rgba(155, 44, 44, 0.1)',
      high: 'rgba(198, 93, 59, 0.1)',
      medium: 'rgba(181, 131, 11, 0.1)',
      low: 'rgba(45, 106, 79, 0.1)'
    };

    return `
      <section class="section-card" style="border-top: 3px solid var(--color-primary);">
        <h2 class="section-title">🚀 Mission Control - Batch Refactoring</h2>
        <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-bottom: var(--space-md);">
          Group similar issues together for efficient batch fixing. Each mission targets 
          <strong>identical issue types within a directory</strong> to maximize impact per PR.
        </p>
        
        <div style="display: flex; gap: var(--space-md); margin-bottom: var(--space-lg);">
          <div style="background: var(--color-bg-alt); padding: var(--space-md); border-radius: var(--radius-md); flex: 1; text-align: center;">
            <div style="font-size: 2rem; font-weight: 700; color: var(--color-primary);">${missions.length}</div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">Active Missions</div>
          </div>
          <div style="background: var(--color-bg-alt); padding: var(--space-md); border-radius: var(--radius-md); flex: 1; text-align: center;">
            <div style="font-size: 2rem; font-weight: 700; color: var(--color-accent);">${missions.reduce((sum, m) => sum + m.items.length, 0)}</div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">Total Issues</div>
          </div>
          <div style="background: var(--color-bg-alt); padding: var(--space-md); border-radius: var(--radius-md); flex: 1; text-align: center;">
            <div style="font-size: 2rem; font-weight: 700; color: var(--color-success);">${missions.filter(m => m.priority === 'critical' || m.priority === 'high').length}</div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">High Priority</div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-md); max-height: 600px; overflow-y: auto;">
          ${missions.map((mission, i) => `
            <div class="mission-card" style="background: ${priorityBg[mission.priority]}; border: 1px solid ${priorityColors[mission.priority]}33; border-left: 4px solid ${priorityColors[mission.priority]}; border-radius: var(--radius-md); padding: var(--space-md);">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-sm);">
                <div style="flex: 1;">
                  <div style="display: flex; align-items: center; gap: var(--space-sm); margin-bottom: var(--space-xs);">
                    <span style="background: ${priorityColors[mission.priority]}; color: white; padding: 2px 8px; border-radius: var(--radius-sm); font-size: 0.65rem; font-weight: 600; text-transform: uppercase;">${mission.priority}</span>
                    <span class="subtype-badge">${mission.subtype}</span>
                  </div>
                  <h3 style="font-size: 1rem; font-weight: 600; color: var(--color-text); margin-bottom: var(--space-xs);">Mission ${i + 1}: ${mission.title}</h3>
                  <p class="mono" style="font-size: 0.75rem; color: var(--color-text-muted);">📁 ${mission.directory}</p>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: 1.5rem; font-weight: 700; color: ${priorityColors[mission.priority]};">${mission.items.length}</div>
                  <div style="font-size: 0.625rem; color: var(--color-text-muted);">issues</div>
                </div>
              </div>
              
              <div style="display: flex; gap: var(--space-md); margin-bottom: var(--space-sm);">
                <div style="font-size: 0.75rem; color: var(--color-text-muted);">
                  ⏱️ Est: <strong>${mission.estimatedEffort}</strong>
                </div>
                <div style="font-size: 0.75rem; color: var(--color-text-muted);">
                  📊 Impact: <strong>${mission.impactScore.toFixed(1)}</strong>
                </div>
              </div>
              
              <!-- Affected Files Preview -->
              <div style="background: rgba(255,255,255,0.7); border-radius: var(--radius-sm); padding: var(--space-sm); margin-bottom: var(--space-sm);">
                <p style="font-size: 0.625rem; color: var(--color-text-muted); margin-bottom: var(--space-xs);">AFFECTED FILES (showing 5 of ${mission.items.length}):</p>
                <div class="mono" style="font-size: 0.7rem; color: var(--color-text-secondary);">
                  ${[...new Set(mission.items.map(item => item.file.split(/[\\/]/).slice(-2).join('/')))].slice(0, 5).map(f => `<div>• ${f}</div>`).join('')}
                  ${mission.items.length > 5 ? `<div style="color: var(--color-text-muted);">... and ${mission.items.length - 5} more</div>` : ''}
                </div>
              </div>
              
              <!-- Quick Action -->
              <div style="display: flex; gap: var(--space-sm);">
                <button class="btn btn-secondary" onclick="document.getElementById('filterSubtype').value='${mission.subtype}'; document.getElementById('filterSearch').value='${mission.directory}'; filterDebt();" style="flex: 1; font-size: 0.75rem;">
                  🔍 View All Issues
                </button>
                <button class="copy-btn" onclick="copyToClipboard('npm run tdcs:remediate -- --subtype=${mission.subtype} --dir=${mission.directory}', this)" style="flex: 1; font-size: 0.75rem;">
                  📋 Copy Fix Command
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  /**
   * Generate Debt Velocity section (Temporal Drift)
   */
  private generateDebtVelocitySection(items: DebtItem[], driftMap: Map<string, DriftAnalysis>): string {
    const velocity = this.calculateDebtVelocity(items, driftMap);
    
    const freshItems = items.filter(i => driftMap.get(i.fingerprint)?.isFresh);
    const legacyItems = items.filter(i => driftMap.get(i.fingerprint)?.isLegacy);
    
    const trendEmoji = velocity.trend === 'improving' ? '📈' : velocity.trend === 'degrading' ? '📉' : '➡️';
    const trendColor = velocity.trend === 'improving' ? 'var(--color-success)' 
                     : velocity.trend === 'degrading' ? 'var(--color-error)' 
                     : 'var(--color-text-muted)';

    return `
      <section class="section-card" style="border-top: 3px solid ${trendColor};">
        <h2 class="section-title">${trendEmoji} Debt Velocity - Temporal Analysis</h2>
        <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-bottom: var(--space-md);">
          Track how fast debt is being introduced vs resolved. 
          <strong style="color: ${trendColor};">${velocity.trend.toUpperCase()}</strong> trend detected.
        </p>
        
        <div class="grid grid-4" style="margin-bottom: var(--space-lg);">
          <div class="summary-card" style="border-left-color: var(--color-accent);">
            <p class="label">Fresh Debt (New)</p>
            <p class="value" style="color: var(--color-accent);">${freshItems.length}</p>
            <p style="font-size: 0.625rem; color: var(--color-text-muted);">Introduced since last baseline</p>
          </div>
          <div class="summary-card" style="border-left-color: var(--color-text-muted);">
            <p class="label">Legacy Debt</p>
            <p class="value" style="color: var(--color-text-muted);">${legacyItems.length}</p>
            <p style="font-size: 0.625rem; color: var(--color-text-muted);">Older than 30 days</p>
          </div>
          <div class="summary-card" style="border-left-color: var(--color-success);">
            <p class="label">Weekly Resolved</p>
            <p class="value" style="color: var(--color-success);">${velocity.resolvedRate}</p>
            <p style="font-size: 0.625rem; color: var(--color-text-muted);">Resolved in last 7 days</p>
          </div>
          <div class="summary-card" style="border-left-color: ${trendColor};">
            <p class="label">Net Velocity</p>
            <p class="value" style="color: ${trendColor};">${velocity.velocity >= 0 ? '+' : ''}${velocity.velocity}</p>
            <p style="font-size: 0.625rem; color: var(--color-text-muted);">Resolved - New (higher = better)</p>
          </div>
        </div>
        
        ${freshItems.length > 0 ? `
          <div style="margin-top: var(--space-md);">
            <h3 style="font-size: 1rem; font-weight: 600; color: var(--color-accent); margin-bottom: var(--space-sm);">🆕 Fresh Debt (Review Needed)</h3>
            <div style="display: flex; flex-direction: column; gap: var(--space-xs); max-height: 200px; overflow-y: auto;">
              ${freshItems.slice(0, 10).map(item => {
                const drift = driftMap.get(item.fingerprint);
                return `
                  <div style="background: rgba(198, 93, 59, 0.08); border: 1px solid rgba(198, 93, 59, 0.2); border-radius: var(--radius-sm); padding: var(--space-sm); display: flex; align-items: center; justify-content: space-between;">
                    <div style="flex: 1; min-width: 0;">
                      <p class="mono" style="font-size: 0.75rem; color: var(--color-text);">${item.file.split(/[\\/]/).slice(-2).join('/')}</p>
                      <p style="color: var(--color-accent); font-size: 0.75rem;">${drift ? `${drift.daysSinceIntroduction} days ago` : 'Recently'} • ${this.extractSubtype(item)}</p>
                    </div>
                    <span class="status-badge severity-${item.severity}" style="font-size: 0.65rem;">${item.severity}</span>
                  </div>
                `;
              }).join('')}
            </div>
            ${freshItems.length > 10 ? `<p style="color: var(--color-accent); font-size: 0.75rem; margin-top: var(--space-sm);">+ ${freshItems.length - 10} more fresh debt items</p>` : ''}
          </div>
        ` : ''}
      </section>
    `;
  }

  /**
   * Load baseline for trend visualization
   */
  private loadBaseline(): BaselineMetrics | null {
    if (!existsSync(this.baselinePath)) {
      return null;
    }

    try {
      const data = readFileSync(this.baselinePath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  /**
   * Generate trend data for charts
   * In a full implementation, this would read from historical data
   */
  private generateTrendData(baseline: BaselineMetrics | null): TrendData {
    const stats = this.registry.getStats();
    
    // Simulated trend data - in production, read from historical snapshots
    const today = new Date();
    const labels: string[] = [];
    const coverage: number[] = [];
    const debtCount: number[] = [];

    // Generate last 7 days of mock trend data
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
      
      // Trend toward current values
      const progress = (7 - i) / 7;
      const baselineCoverage = baseline?.coverage.lines || 60;
      const currentCoverage = baseline?.coverage.lines || 75;
      coverage.push(Math.round(baselineCoverage + (currentCoverage - baselineCoverage) * progress));
      
      const baselineDebt = (baseline?.debtCount || stats.totalDebt + 5);
      debtCount.push(Math.round(baselineDebt - (baselineDebt - stats.totalDebt) * progress));
    }

    return { labels, coverage, debtCount };
  }
}
