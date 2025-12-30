# Contributing to TDCS

Thank you for your interest in contributing to the Technical Debt Control System! This project enforces strict quality standards, so please follow these guidelines.

## The Ratchet Applies to Contributors Too! 🔒

All contributions must:
1. ✅ Pass The Ratchet (maintain or improve coverage)
2. ✅ Include tests (behavioral parity)
3. ✅ Follow the 500-line rule (files < 500 lines)
4. ✅ Update debt registry if applicable

## Development Setup

```bash
# Clone the repository
git clone https://github.com/your-org/tdcs.git
cd tdcs

# Install dependencies
npm install

# Initialize TDCS
npm run tdcs:init

# Run tests
npm test

# Build
npm run build
```

## Making Changes

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Write tests first** (TDD)
   ```bash
   # Create test file
   touch src/your-module/__tests__/your-feature.test.ts
   
   # Write failing tests
   npm test -- --watch
   ```

3. **Implement the feature**
   - Follow TypeScript best practices
   - Keep functions < 50 lines
   - Keep files < 500 lines
   - Complexity < 15

4. **Scan for debt**
   ```bash
   npm run tdcs:scan
   ```

5. **Run The Ratchet**
   ```bash
   npm run tdcs:gate
   ```

6. **Commit with meaningful messages**
   ```bash
   git commit -m "feat: add N+1 query detection for Python"
   ```

## Pull Request Process

1. **Ensure all checks pass:**
   - ✅ Tests pass (`npm test`)
   - ✅ Linting passes (`npm run lint`)
   - ✅ Build succeeds (`npm run build`)
   - ✅ The Ratchet passes (`npm run tdcs:gate`)

2. **Update documentation:**
   - Update README if adding features
   - Update architecture docs if changing design
   - Add JSDoc comments

3. **Create PR with:**
   - Clear description of changes
   - Screenshots/examples if applicable
   - Link to related issues

4. **Code Review:**
   - Address all feedback
   - Re-run The Ratchet after changes

## Code Style

We use ESLint and Prettier. Configuration is enforced via pre-commit hooks.

```bash
# Auto-fix issues
npm run lint:fix
npm run format
```

## Testing Standards

- **Unit Tests:** 80%+ coverage
- **Integration Tests:** For multi-component features
- **E2E Tests:** For CLI commands

Example test:
```typescript
describe('DebtClassifier', () => {
  it('should generate unique fingerprints', () => {
    const classifier = new DebtClassifier();
    const smell: CodeSmell = {
      type: 'GOD_FILE',
      severity: DebtSeverity.CRITICAL,
      file: 'src/test.ts',
      startLine: 1,
      description: 'Test',
    };
    
    const fp1 = classifier.generateFingerprint(smell);
    const fp2 = classifier.generateFingerprint(smell);
    
    expect(fp1).toBe(fp2);
  });
});
```

## Adding New Features

### New Code Smell Detection

1. Add smell type to `src/types/index.ts`
2. Implement detection in `src/scanner/index.ts`
3. Add classification logic in `src/classifier/index.ts`
4. Write tests
5. Update documentation

### New Language Support

1. Install Tree-sitter parser: `npm install tree-sitter-<language>`
2. Update `CodeScanner.configs`
3. Add language-specific patterns
4. Test with sample files
5. Update docs

## Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation only
- `style:` Formatting changes
- `refactor:` Code restructuring
- `test:` Adding tests
- `chore:` Build/tooling changes

## Questions?

- 📖 Read the [Architecture Guide](docs/architecture.md)
- 💬 Open a [Discussion](https://github.com/your-org/tdcs/discussions)
- 🐛 Report bugs via [Issues](https://github.com/your-org/tdcs/issues)

---

**Remember:** We're building a system that enforces quality. Let's lead by example! 🎯
