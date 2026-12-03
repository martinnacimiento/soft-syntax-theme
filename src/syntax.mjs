// Reading View emits Prism tokens. The editor emits Obsidian's CodeMirror classes.
export const tokenSelectors = {
  comment: ['.comment, .prolog, .doctype, .cdata', '.cm-comment, .cm-meta'],
  keyword: ['.keyword, .atrule', '.cm-keyword, .cm-qualifier'],
  string: ['.string, .char, .attr-value, .inserted', '.cm-string, .cm-string-2'],
  number: ['.number', '.cm-number'],
  boolean: ['.boolean', '.cm-atom, .cm-bool, .cm-boolean'],
  function: ['.function, .builtin', '.cm-def, .cm-builtin, .cm-function'],
  variable: ['.variable, .parameter', '.cm-variable, .cm-variable-2, .cm-variable-3'],
  constant: ['.constant, .symbol', '.cm-constant'],
  class: ['.class-name', '.cm-class, .cm-class-name'],
  type: ['.type, .generic', '.cm-type'],
  property: ['.property, .property-access, .entity, .url', '.cm-property'],
  operator: ['.operator, .important', '.cm-operator'],
  punctuation: ['.punctuation', '.cm-punctuation, .cm-bracket, .cm-separator'],
  tag: ['.tag, .selector, .deleted', '.cm-tag'],
  attribute: ['.attr-name', '.cm-attribute'],
  regex: ['.regex', '.cm-regexp, .cm-regex'],
};

export const languages = {
  typescript: 'TypeScript', ts: 'TypeScript', javascript: 'JavaScript', js: 'JavaScript',
  python: 'Python', py: 'Python', json: 'JSON', yaml: 'YAML', yml: 'YAML',
  bash: 'Bash', shell: 'Shell', sh: 'Shell', sql: 'SQL', html: 'HTML',
  markup: 'HTML', css: 'CSS', markdown: 'Markdown', md: 'Markdown',
  rust: 'Rust', go: 'Go', java: 'Java', cpp: 'C++', csharp: 'C#',
  ruby: 'Ruby', swift: 'Swift', kotlin: 'Kotlin', toml: 'TOML',
};
