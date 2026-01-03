/**
 * AI Remediation Engine
 * Advisory system that proposes test-first remediation plans
 * 
 * Enhanced Features:
 * - Context Injection: Sends AST metadata (node type, nesting depth, etc.)
 * - Modularization Templates: Project-aware directory structure suggestions
 * - Token Management: Smart context extraction for large files (imports, class signatures)
 */

import Anthropic from '@anthropic-ai/sdk';
import { DebtItem, RemediationPlan } from '../types';
import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { dirname, basename, join } from 'path';
import { Logger } from '../utils/logger';

const logger = new Logger('AIAdvisor');

/**
 * AST Metadata for enhanced context injection
 */
interface ASTMetadata {
  nodeType?: string;           // e.g., 'for_statement', 'function_definition'
  nestingDepth?: number;       // How deep is this node nested?
  variablesInvolved?: string[]; // Variable names relevant to the issue
  loopType?: string;           // 'for', 'while', 'forEach'
  isAsync?: boolean;           // Is this in an async context?
  parentFunction?: string;     // Name of containing function
  complexity?: number;         // Cognitive complexity if calculated
}

/**
 * File structure context for modularization suggestions
 */
interface ProjectContext {
  siblingFiles: string[];      // Other files in same directory
  directoryStructure: string[]; // Parent directory layout
  commonPatterns: string[];     // Detected patterns (e.g., 'uses FastAPI', 'React component')
  suggestedModulePath?: string; // Where to extract new modules
}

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
   * Enhanced with AST metadata and project context
   */
  async generatePlan(debtItem: DebtItem): Promise<RemediationPlan | null> {
    if (!this.enabled || !this.client) {
      return this.generateFallbackPlan(debtItem);
    }

    try {
      // Enhanced context extraction based on debt type
      const isGodFile = debtItem.description.includes('GOD_FILE') || 
                        debtItem.description.includes('2,000 lines') ||
                        debtItem.description.includes('500 lines');
      
      // For God Files: Extract imports, class signatures, and structure
      const fileContext = isGodFile 
        ? this.extractGodFileContext(debtItem.file)
        : this.readFileContext(debtItem.file, debtItem.startLine, debtItem.endLine);
      
      // Extract AST metadata from the debt item
      const astMetadata = this.extractASTMetadata(debtItem);
      
      // Get project context for modularization suggestions
      const projectContext = this.analyzeProjectContext(debtItem.file);
      
      // Build enhanced prompt with all context
      const prompt = this.buildEnhancedPrompt(debtItem, fileContext, astMetadata, projectContext);

      const response = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 3000, // Increased for detailed modularization plans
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
   * Extract AST metadata from debt item for context injection
   */
  private extractASTMetadata(debtItem: DebtItem): ASTMetadata {
    const metadata: ASTMetadata = {};
    const desc = debtItem.description.toLowerCase();
    
    // Infer node type from debt type
    if (desc.includes('n+1') || desc.includes('loop')) {
      metadata.nodeType = 'loop_with_query';
      metadata.loopType = desc.includes('for') ? 'for' : 
                          desc.includes('while') ? 'while' : 
                          desc.includes('foreach') ? 'forEach' : 'unknown';
    }
    
    if (desc.includes('function') || desc.includes('complexity')) {
      metadata.nodeType = 'function_definition';
    }
    
    if (desc.includes('god_file') || desc.includes('lines')) {
      metadata.nodeType = 'module';
    }
    
    // Extract complexity if available
    const complexityMatch = desc.match(/complexity[:\s]+(\d+)/i);
    if (complexityMatch) {
      metadata.complexity = parseInt(complexityMatch[1], 10);
    }
    
    // Extract nesting depth if mentioned
    const nestingMatch = desc.match(/nest(?:ing|ed)[:\s]+(\d+)/i);
    if (nestingMatch) {
      metadata.nestingDepth = parseInt(nestingMatch[1], 10);
    }
    
    // Check for async context indicators
    metadata.isAsync = desc.includes('async') || 
                       desc.includes('await') || 
                       desc.includes('promise');
    
    // Extract variable names mentioned in description
    const varMatch = desc.match(/["'`]([a-zA-Z_][a-zA-Z0-9_]*)["'`]/g);
    if (varMatch) {
      metadata.variablesInvolved = varMatch.map(v => v.replace(/["'`]/g, ''));
    }
    
    return metadata;
  }

  /**
   * Analyze project context for modularization suggestions
   */
  private analyzeProjectContext(filePath: string): ProjectContext {
    const context: ProjectContext = {
      siblingFiles: [],
      directoryStructure: [],
      commonPatterns: [],
    };
    
    try {
      const dir = dirname(filePath);
      const fileName = basename(filePath);
      
      // Get sibling files
      if (existsSync(dir)) {
        context.siblingFiles = readdirSync(dir)
          .filter(f => f !== fileName && !f.startsWith('.'))
          .slice(0, 15); // Limit to avoid token bloat
      }
      
      // Get parent directory structure (2 levels up)
      const parentDir = dirname(dir);
      if (existsSync(parentDir)) {
        context.directoryStructure = readdirSync(parentDir)
          .filter(f => {
            try {
              return statSync(join(parentDir, f)).isDirectory();
            } catch {
              return false;
            }
          })
          .slice(0, 10);
      }
      
      // Detect common patterns from file content
      try {
        const content = readFileSync(filePath, 'utf-8').slice(0, 2000); // First 2KB
        
        if (content.includes('FastAPI') || content.includes('fastapi')) {
          context.commonPatterns.push('FastAPI application');
        }
        if (content.includes('from pydantic') || content.includes('BaseModel')) {
          context.commonPatterns.push('Uses Pydantic schemas');
        }
        if (content.includes('SQLAlchemy') || content.includes('Session')) {
          context.commonPatterns.push('SQLAlchemy ORM');
        }
        if (content.includes('React') || content.includes('useState')) {
          context.commonPatterns.push('React component');
        }
        if (content.includes('prisma')) {
          context.commonPatterns.push('Prisma ORM');
        }
        if (content.includes('@router') || content.includes('APIRouter')) {
          context.commonPatterns.push('FastAPI Router');
        }
        if (content.includes('class ') && content.includes('Service')) {
          context.commonPatterns.push('Service class pattern');
        }
      } catch {
        // Ignore read errors
      }
      
      // Suggest module path based on file location
      const fileBase = basename(filePath, '.py').replace(/_service|_controller|_handler/g, '');
      context.suggestedModulePath = join(dir, fileBase);
      
    } catch (error) {
      logger.debug(`Project context analysis failed: ${error}`);
    }
    
    return context;
  }

  /**
   * Extract smart context for God Files (imports, class signatures, structure)
   * For files > 500 lines, we can't send everything - extract the skeleton
   */
  private extractGodFileContext(filePath: string): string {
    try {
      const content = readFileSync(filePath, 'utf-8');
      const lines = content.split('\n');
      const totalLines = lines.length;
      
      const sections: string[] = [];
      
      // 1. Extract all imports (crucial for understanding dependencies)
      const imports: string[] = [];
      for (let i = 0; i < Math.min(100, lines.length); i++) {
        const line = lines[i];
        if (line.match(/^(?:import|from|const\s+\w+\s*=\s*require)/)) {
          imports.push(line);
        }
        // Stop after first non-import, non-empty, non-comment line
        if (imports.length > 0 && line.trim() && !line.match(/^(?:import|from|#|\/\/|\/\*|\*)/)) {
          break;
        }
      }
      sections.push(`# IMPORTS (${imports.length} total):\n${imports.join('\n')}`);
      
      // 2. Extract all class/function signatures (the skeleton)
      const signatures: string[] = [];
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // Python class definition
        if (line.match(/^class\s+\w+/)) {
          signatures.push(`\n# Line ${i + 1}\n${line}`);
        }
        // Python function definition (top-level or method)
        else if (line.match(/^\s*(?:async\s+)?def\s+\w+/)) {
          const funcLine = `# Line ${i + 1}: ${line.trim()}`;
          signatures.push(funcLine);
        }
        // TypeScript/JS class definition
        else if (line.match(/^(?:export\s+)?class\s+\w+/)) {
          signatures.push(`\n# Line ${i + 1}\n${line}`);
        }
        // TypeScript/JS function definition
        else if (line.match(/^(?:export\s+)?(?:async\s+)?function\s+\w+/) ||
                 line.match(/^(?:export\s+)?const\s+\w+\s*=\s*(?:async\s+)?\(/)) {
          signatures.push(`# Line ${i + 1}: ${line.trim()}`);
        }
        // Method in a class (indented function)
        else if (line.match(/^\s{2,}(?:async\s+)?(?:def|function)\s+\w+/) ||
                 line.match(/^\s{2,}\w+\s*\([^)]*\)\s*[:{]/)) {
          signatures.push(`  # Line ${i + 1}: ${line.trim()}`);
        }
        // Decorators (important for FastAPI routes)
        else if (line.match(/^\s*@(?:router|app|get|post|put|delete|patch)/i)) {
          signatures.push(`# Line ${i + 1}: ${line.trim()}`);
        }
      }
      sections.push(`\n# FILE SKELETON (${totalLines} lines total):\n${signatures.slice(0, 50).join('\n')}`);
      
      // 3. Extract API route handlers summary (if FastAPI/Express)
      const routes: string[] = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.match(/@(?:router|app)\.(get|post|put|delete|patch)/i) ||
            line.match(/router\.(get|post|put|delete|patch)\s*\(/i)) {
          // Get next line too (function def)
          const nextLine = lines[i + 1] || '';
          routes.push(`Line ${i + 1}: ${line.trim()}\n        ${nextLine.trim()}`);
        }
      }
      if (routes.length > 0) {
        sections.push(`\n# API ROUTES (${routes.length} endpoints):\n${routes.slice(0, 20).join('\n')}`);
      }
      
      // 4. Summary statistics
      const classCount = (content.match(/^class\s+\w+/gm) || []).length;
      const funcCount = (content.match(/^(?:async\s+)?def\s+\w+/gm) || []).length +
                        (content.match(/^(?:export\s+)?(?:async\s+)?function\s+\w+/gm) || []).length;
      
      sections.push(`\n# STATISTICS:\n- Total Lines: ${totalLines}\n- Classes: ${classCount}\n- Functions: ${funcCount}\n- Routes: ${routes.length}`);
      
      return sections.join('\n\n');
    } catch (error) {
      logger.warn(`Could not extract God file context from ${filePath}: ${error}`);
      return '// File content unavailable';
    }
  }

  /**
   * Build enhanced prompt with AST metadata and project context
   */
  private buildEnhancedPrompt(
    debtItem: DebtItem, 
    fileContent: string, 
    astMetadata: ASTMetadata,
    projectContext: ProjectContext
  ): string {
    const isGodFile = debtItem.description.includes('GOD_FILE') || 
                      debtItem.description.includes('2,000 lines') ||
                      debtItem.description.includes('500 lines');
    
    // Build AST context section
    const astSection = astMetadata.nodeType ? `
**AST Context (for precise refactoring):**
- Node Type: ${astMetadata.nodeType}
${astMetadata.loopType ? `- Loop Type: ${astMetadata.loopType}` : ''}
${astMetadata.nestingDepth ? `- Nesting Depth: ${astMetadata.nestingDepth}` : ''}
${astMetadata.complexity ? `- Cognitive Complexity: ${astMetadata.complexity}` : ''}
${astMetadata.isAsync ? `- Async Context: Yes (ensure async/await correctness)` : ''}
${astMetadata.variablesInvolved?.length ? `- Key Variables: ${astMetadata.variablesInvolved.join(', ')}` : ''}
` : '';

    // Build project context section
    const projectSection = `
**Project Context (for modularization):**
- Sibling Files: ${projectContext.siblingFiles.slice(0, 8).join(', ') || 'None detected'}
- Directory Folders: ${projectContext.directoryStructure.slice(0, 6).join(', ') || 'None detected'}
- Detected Patterns: ${projectContext.commonPatterns.join(', ') || 'None detected'}
${projectContext.suggestedModulePath ? `- Suggested Module Location: ${projectContext.suggestedModulePath}/` : ''}
`;

    // Build modularization template for God Files
    const modularizationTemplate = isGodFile ? `
**MODULARIZATION TEMPLATE (use this structure):**
Based on the project layout, suggest extracting into:
\`\`\`
${projectContext.suggestedModulePath || 'extracted_module'}/
├── __init__.py           # Re-exports for backward compatibility
├── api.py               # API route handlers (FastAPI/Express)
├── service.py           # Business logic layer
├── repository.py        # Database access layer
├── schemas.py           # Pydantic models / TypeScript interfaces
├── models.py            # ORM models if applicable
└── utils.py             # Shared utilities
\`\`\`
Follow this vertical slice pattern. Each file should be < 500 lines.
` : '';

    return `You are a senior software architect helping to remediate technical debt.

**Debt Item:**
- Type: ${debtItem.type}
- Severity: ${debtItem.severity}
- File: ${debtItem.file}
- Lines: ${debtItem.startLine}-${debtItem.endLine || debtItem.startLine}
- Description: ${debtItem.description}
- Churn Score: ${debtItem.churnScore}/100 (higher = more frequently modified)
${astSection}${projectSection}
**Code Context:**
\`\`\`
${fileContent}
\`\`\`
${modularizationTemplate}
**Engineering Standards (MUST FOLLOW):**

📏 **THE 500-LINE RULE:**
- Files exceeding 500 lines should be split into smaller, focused modules
- Files exceeding 2,000 lines are CRITICAL Architectural Debt requiring immediate modularization
- Apply Domain-Driven Design: split by business capability, not by technical layer
- Each extracted module should have a single responsibility
- Prefer vertical slices (feature-complete modules) over horizontal layers

📊 **HOTSPOT AWARENESS:**
- Churn Score ${debtItem.churnScore}/100 indicates modification frequency
- High-churn files (>50) need extra care: smaller changes, more tests
- Consider if file structure itself is causing frequent changes

**Your Task:**
Generate a remediation plan following these principles:
1. **Behavioral Parity:** Propose tests FIRST that validate current behavior
2. **Incremental:** Break down into small, safe steps
3. **Test-Driven:** Each step must have tests that pass before and after
4. **Clear:** Explain WHY each change improves the code
5. **500-Line Compliance:** If file exceeds 500 lines, propose domain-driven splitting
${isGodFile ? '6. **Use the Modularization Template:** Suggest specific file paths following the project structure' : ''}

**Output Format (JSON):**
{
  "plan": "High-level description of the refactoring approach",
  "estimatedEffort": "XYZ hours/days",
  "tests": ["test file 1", "test file 2"],
  "implementationSteps": [
    "Step 1: Write tests for current behavior...",
    "Step 2: Extract method X...",
    "Step 3: Verify all tests pass..."
  ]${isGodFile ? `,
  "suggestedStructure": {
    "directory": "path/to/new/module",
    "files": ["api.py", "service.py", "schemas.py"]
  }` : ''}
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
        plan: 'Apply the 500-Line Rule: Extract domain-driven modules using vertical slicing (feature-complete modules)',
        estimatedEffort: '16h',
        tests: [`${debtItem.file}.spec.ts`],
        implementationSteps: [
          '📏 THE 500-LINE RULE: Target < 500 lines per file',
          'Step 1: Map all dependencies and identify business domain boundaries',
          'Step 2: Write comprehensive integration tests for current behavior (Behavioral Parity)',
          'Step 3: Identify first vertical slice (feature-complete functionality)',
          'Step 4: Extract to new module with its own tests',
          'Step 5: Verify all original tests pass (no regression)',
          'Step 6: Repeat until original file is < 500 lines',
          'Step 7: Document the new module boundaries in architecture.md',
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

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHEMA STANDARDIZATION AGENT
  // Generates vertical-slice remediation plans for vocabulary debt
  // ═══════════════════════════════════════════════════════════════════════════

  /**
   * Known vocabulary mappings for entity standardization
   * Maps legacy/variant terms to canonical standard terms
   */
  static readonly VOCABULARY_STANDARDS: Record<string, string> = {
    'machinery': 'assets',
    'equipment': 'assets',
    'unit': 'assets',
    'wo': 'work_orders',
    'workorder': 'work_orders',
    'maint': 'maintenance_logs',
    'emp': 'users',
    'employee': 'users',
    'staff': 'users',
    'loc': 'locations',
    'site': 'locations',
    'facility': 'locations',
  };

  /**
   * Get the standard term for a legacy term
   */
  getStandardTerm(legacyTerm: string): string | undefined {
    return AIRemediationEngine.VOCABULARY_STANDARDS[legacyTerm.toLowerCase()];
  }

  /**
   * Generate a schema standardization fix for vocabulary debt
   * Creates a complete vertical-slice remediation plan across all layers
   */
  async generateSchemaFix(options: {
    legacyTerm: string;
    standardTerm: string;
    relatedItems: DebtItem[];
    projectRoot?: string;
  }): Promise<SchemaCampaign> {
    // Destructure with underscore prefix to indicate intentionally unused
    const { legacyTerm, standardTerm, relatedItems, projectRoot: _projectRoot = '.' } = options;
    
    logger.info(`Generating schema fix: ${legacyTerm} → ${standardTerm} (${relatedItems.length} related items)`);

    // Categorize related items by layer
    const layers = this.categorizeByLayer(relatedItems);
    
    // Generate campaign ID
    const campaignId = `CAMP-${Date.now().toString(36).toUpperCase()}`;
    
    // Calculate effort based on item count
    const totalItems = relatedItems.length;
    const estimatedEffort = totalItems <= 10 ? '2h' : 
                            totalItems <= 30 ? '4h' : 
                            totalItems <= 50 ? '1d' : '2d';

    const campaign: SchemaCampaign = {
      id: campaignId,
      name: `Schema Standardization: ${legacyTerm} → ${standardTerm}`,
      legacyTerm,
      standardTerm,
      totalItems,
      estimatedEffort,
      status: 'PLANNED',
      
      // Phase 1: Database Migration
      phase1_database: {
        phase: 'Phase 1: Database Migration',
        description: `Rename table "${legacyTerm}" to "${standardTerm}" with foreign key updates`,
        blocking: true,
        steps: [
          {
            type: 'migration',
            file: `migrations/rename_${legacyTerm}_to_${standardTerm}.py`,
            description: `Alembic migration to rename ${legacyTerm} → ${standardTerm}`,
            template: this.generateAlembicMigration(legacyTerm, standardTerm),
          },
        ],
        affectedItems: layers.database,
      },

      // Phase 2: Backend Updates
      phase2_backend: {
        phase: 'Phase 2: Backend (Python)',
        description: 'Update SQLAlchemy models, Pydantic schemas, and FastAPI routes',
        blocking: true,
        steps: [
          {
            type: 'model',
            file: `models/${this.singularize(standardTerm)}.py`,
            description: `Update SQLAlchemy model from ${this.capitalize(legacyTerm)} to ${this.capitalize(this.singularize(standardTerm))}`,
            template: this.generateSQLAlchemyModel(legacyTerm, standardTerm),
          },
          {
            type: 'schema',
            file: `schemas/${this.singularize(standardTerm)}.py`,
            description: `Update Pydantic schemas to use ${standardTerm}`,
            template: this.generatePydanticSchemas(legacyTerm, standardTerm),
          },
          {
            type: 'routes',
            file: `routes/${standardTerm}.py`,
            description: `Rename route file and update prefixes`,
            changes: [
              `router = APIRouter(prefix="/api/v1/${standardTerm}")`,
              `# Was: /api/v1/${legacyTerm}`,
            ],
          },
        ],
        affectedItems: layers.python,
      },

      // Phase 3: Frontend Updates  
      phase3_frontend: {
        phase: 'Phase 3: Frontend (TypeScript)',
        description: 'Update TypeScript interfaces, API clients, and React state',
        blocking: false,
        steps: [
          {
            type: 'types',
            file: `types/${this.singularize(standardTerm)}.ts`,
            description: `Update TypeScript interface from ${this.toPascalCase(legacyTerm)} to ${this.toPascalCase(this.singularize(standardTerm))}`,
            template: this.generateTypeScriptInterface(legacyTerm, standardTerm),
          },
          {
            type: 'api',
            file: `api/${standardTerm}Api.ts`,
            description: 'Update API client endpoints',
            changes: [
              `getAll: () => api.get<${this.toPascalCase(this.singularize(standardTerm))}[]>('/api/v1/${standardTerm}')`,
              'getById: (id: number) => api.get<' + this.toPascalCase(this.singularize(standardTerm)) + '>(`/api/v1/' + standardTerm + '/${id}`)',
            ],
          },
          {
            type: 'state',
            file: `state/${standardTerm}Slice.ts`,
            description: 'Update Redux/Zustand slice name',
            changes: [
              `name: '${standardTerm}'`,
              `items: [] as ${this.toPascalCase(this.singularize(standardTerm))}[]`,
            ],
          },
        ],
        affectedItems: layers.typescript,
      },

      // Verification steps
      verification: {
        steps: [
          'Run Alembic migration: alembic upgrade head',
          'Verify no FK constraint errors',
          'Run backend tests: pytest',
          'Run frontend tests: npm test',
          'Run TDCS scan: npm run tdcs:scan',
          'Verify zero schema violations for this entity',
        ],
        rollbackPlan: [
          'Run Alembic downgrade: alembic downgrade -1',
          'Restore Python files from git',
          'Restore TypeScript files from git',
        ],
      },

      // PR details
      prDetails: {
        title: `refactor(schema): standardize ${legacyTerm} → ${standardTerm} across all layers`,
        description: this.generatePRDescription(legacyTerm, standardTerm, layers),
        labels: ['schema-standardization', 'tech-debt', 'cross-stack'],
      },
    };

    return campaign;
  }

  /**
   * Categorize debt items by architectural layer
   */
  private categorizeByLayer(items: DebtItem[]): SchemaLayers {
    const layers: SchemaLayers = {
      database: [],
      python: [],
      typescript: [],
    };

    for (const item of items) {
      const file = item.file.toLowerCase();
      
      if (file.endsWith('.sql') || file.includes('migration') || file.includes('alembic')) {
        layers.database.push(item);
      } else if (file.endsWith('.py')) {
        layers.python.push(item);
      } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
        layers.typescript.push(item);
      }
    }

    return layers;
  }

  /**
   * Generate Alembic migration template
   */
  private generateAlembicMigration(legacyTerm: string, standardTerm: string): string {
    const singular = this.singularize(standardTerm);
    return `"""Rename ${legacyTerm} to ${standardTerm}

Revision ID: auto_generated
Revises: previous_revision
Create Date: ${new Date().toISOString()}
"""
from alembic import op

# revision identifiers
revision = 'auto_generated'
down_revision = 'previous_revision'
branch_labels = None
depends_on = None


def upgrade():
    # Rename table
    op.rename_table('${legacyTerm}', '${standardTerm}')
    
    # Update foreign key columns that reference this table
    op.alter_column('work_orders', '${this.singularize(legacyTerm)}_id', 
                    new_column_name='${singular}_id')
    
    # Recreate foreign key constraint
    op.drop_constraint('fk_work_orders_${this.singularize(legacyTerm)}_id', 'work_orders', type_='foreignkey')
    op.create_foreign_key(
        'fk_work_orders_${singular}_id',
        'work_orders', '${standardTerm}',
        ['${singular}_id'], ['id']
    )


def downgrade():
    # Reverse the migration
    op.rename_table('${standardTerm}', '${legacyTerm}')
    op.alter_column('work_orders', '${singular}_id', 
                    new_column_name='${this.singularize(legacyTerm)}_id')
    op.drop_constraint('fk_work_orders_${singular}_id', 'work_orders', type_='foreignkey')
    op.create_foreign_key(
        'fk_work_orders_${this.singularize(legacyTerm)}_id',
        'work_orders', '${legacyTerm}',
        ['${this.singularize(legacyTerm)}_id'], ['id']
    )
`;
  }

  /**
   * Generate SQLAlchemy model template
   */
  private generateSQLAlchemyModel(legacyTerm: string, standardTerm: string): string {
    const className = this.toPascalCase(this.singularize(standardTerm));
    return `# ${this.singularize(standardTerm)}.py (formerly ${this.singularize(legacyTerm)}.py)
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class ${className}(Base):
    __tablename__ = "${standardTerm}"  # Was: "${legacyTerm}"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    status_id = Column(Integer, ForeignKey("statuses.id"))
    
    # Relationships
    status = relationship("Status", back_populates="${standardTerm}")
    work_orders = relationship("WorkOrder", back_populates="${this.singularize(standardTerm)}")
`;
  }

  /**
   * Generate Pydantic schemas template
   */
  private generatePydanticSchemas(legacyTerm: string, standardTerm: string): string {
    const className = this.toPascalCase(this.singularize(standardTerm));
    return `# ${this.singularize(standardTerm)}.py (formerly ${this.singularize(legacyTerm)}.py)
from pydantic import BaseModel
from typing import Optional


class ${className}Base(BaseModel):
    name: str
    status_id: Optional[int] = None


class ${className}Create(${className}Base):
    pass


class ${className}Update(BaseModel):
    name: Optional[str] = None
    status_id: Optional[int] = None


class ${className}Response(${className}Base):
    id: int
    
    class Config:
        from_attributes = True
`;
  }

  /**
   * Generate TypeScript interface template
   */
  private generateTypeScriptInterface(legacyTerm: string, standardTerm: string): string {
    const typeName = this.toPascalCase(this.singularize(standardTerm));
    return `// ${this.singularize(standardTerm)}.ts (formerly ${this.singularize(legacyTerm)}.ts)

export interface ${typeName} {
  id: number;
  name: string;
  statusId: number;  // camelCase for TypeScript
  createdAt: string;
  updatedAt: string;
}

export interface ${typeName}Create {
  name: string;
  statusId?: number;
}

export interface ${typeName}Update {
  name?: string;
  statusId?: number;
}
`;
  }

  /**
   * Generate PR description for schema standardization
   */
  private generatePRDescription(legacyTerm: string, standardTerm: string, layers: SchemaLayers): string {
    return `## Schema Standardization: \`${legacyTerm}\` → \`${standardTerm}\`

### Summary
This PR standardizes the entity naming from \`${legacyTerm}\` to \`${standardTerm}\` across all architectural layers.

### Changes by Layer

#### Phase 1: Database (${layers.database.length} files)
- [ ] Alembic migration to rename table
- [ ] Update foreign key constraints
- [ ] Verify migration runs without errors

#### Phase 2: Backend (${layers.python.length} files)
- [ ] Rename SQLAlchemy model class
- [ ] Update \`__tablename__\` to "${standardTerm}"
- [ ] Update Pydantic schemas
- [ ] Update FastAPI route prefixes
- [ ] Run pytest

#### Phase 3: Frontend (${layers.typescript.length} files)
- [ ] Rename TypeScript interface
- [ ] Update API client endpoints
- [ ] Update Redux/Zustand slice
- [ ] Run npm test

### Verification
\`\`\`bash
# Run after merge
npm run tdcs:scan
# Expect: 0 VOCABULARY_DEBT items for "${legacyTerm}"
\`\`\`

### Rollback
\`\`\`bash
alembic downgrade -1
git checkout HEAD~1 -- backend/ frontend/
\`\`\`

---
*Generated by TDCS Schema Standardization Agent*
`;
  }

  // ─── Schema Utilities ────────────────────────────────────────────────

  /**
   * Convert plural to singular (simple heuristic)
   */
  private singularize(word: string): string {
    if (word.endsWith('ies')) {
      return word.slice(0, -3) + 'y';
    }
    if (word.endsWith('es') && (word.endsWith('xes') || word.endsWith('shes') || word.endsWith('ches'))) {
      return word.slice(0, -2);
    }
    if (word.endsWith('s') && !word.endsWith('ss')) {
      return word.slice(0, -1);
    }
    return word;
  }

  /**
   * Capitalize first letter
   */
  private capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /**
   * Convert to PascalCase
   */
  private toPascalCase(str: string): string {
    return str
      .split(/[_\s-]+/)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join('');
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// Schema Campaign Types
// ═══════════════════════════════════════════════════════════════════════════

export interface SchemaCampaign {
  id: string;
  name: string;
  legacyTerm: string;
  standardTerm: string;
  totalItems: number;
  estimatedEffort: string;
  status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  
  phase1_database: SchemaPhase;
  phase2_backend: SchemaPhase;
  phase3_frontend: SchemaPhase;
  
  verification: {
    steps: string[];
    rollbackPlan: string[];
  };
  
  prDetails: {
    title: string;
    description: string;
    labels: string[];
  };
}

export interface SchemaPhase {
  phase: string;
  description: string;
  blocking: boolean;
  steps: SchemaStep[];
  affectedItems: DebtItem[];
}

export interface SchemaStep {
  type: 'migration' | 'model' | 'schema' | 'routes' | 'types' | 'api' | 'state';
  file: string;
  description: string;
  template?: string;
  changes?: string[];
}

export interface SchemaLayers {
  database: DebtItem[];
  python: DebtItem[];
  typescript: DebtItem[];
}
