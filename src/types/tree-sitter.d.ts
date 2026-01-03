// Type declarations for Tree-sitter language parsers
// These modules don't ship with their own type definitions

declare module 'tree-sitter-typescript' {
  import { Language } from 'tree-sitter';
  const typescript: Language;
  const tsx: Language;
  export default { typescript, tsx };
  export { typescript, tsx };
}

declare module 'tree-sitter-python' {
  import { Language } from 'tree-sitter';
  const python: Language;
  export default python;
}

declare module 'tree-sitter-javascript' {
  import { Language } from 'tree-sitter';
  const javascript: Language;
  export default javascript;
}
