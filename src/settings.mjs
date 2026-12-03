import { appearances } from './appearance.mjs';
import { palettes, syntaxRoles } from './palettes.mjs';

const setting = (id, title, type, options = {}) => ({ id: 'ss-' + id, title, type, ...options });
const group = (id, title, level = 1) => setting(id, title, 'heading', { level, collapsed: true });
const toggle = (id, title, description) => setting(id, title, 'class-toggle', { description });
const menu = (id, title, options, description) => setting(id, title, 'class-select', {
  description, allowEmpty: false, default: 'ss-' + options[0][0],
  options: options.map(([value, label]) => ({ label, value: 'ss-' + value })),
});
const text = (id, title, value, description) => setting(id, title, 'variable-text', { default: value, description });
const number = (id, title, value, format) => setting(id, title, 'variable-number', { default: value, format });
const slider = (id, title, value, min, max, step, format) => setting(id, title, 'variable-number-slider', {
  default: value, min, max, step, format,
});
const color = (id, title, light, dark, description) => setting(id, title, 'variable-themed-color', {
  description, format: 'hex', 'default-light': light, 'default-dark': dark,
});
const appearanceColor = (id, title) => color(id, title, appearances.light[id], appearances.dark[id]);
const syntaxHelp = 'Applies across palettes for the current app appearance. Reset to use the palette color.';

export const headingSizes = [1.85, 1.45, 1.2, 1.05, 1, 0.95];

export const settings = [
  group('appearance', 'Appearance'),
  menu('appearance-preset', 'Light appearance', [
    ['classic', 'Classic Light'], ['warm', 'Warm Light'],
  ], 'Switch between light and graphite Dark under Settings → Appearance → Base color scheme.'),
  ...[
    ['page', 'Note background'], ['sidebar', 'Sidebar background'], ['text', 'Main text'],
    ['muted', 'Muted text'], ['faint', 'Faint text'], ['accent', 'Interface accent'],
    ['border', 'Border contrast'],
  ].map(([id, title]) => appearanceColor(id, title)),
  menu('sidebar-density', 'File explorer density', [
    ['sidebar-normal', 'Default'], ['sidebar-compact', 'Compact'], ['sidebar-roomy', 'Roomy'],
  ]),
  setting('explorer-depth-guides', 'Color file explorer guides by depth', 'class-toggle', {
    default: true,
    description: 'Cycles through five muted colors on the folder indentation guides.',
  }),
  slider('interface-spacing', 'File explorer side inset', 8, 0, 20, 1, 'px'),

  group('typography', 'Typography'),
  text('interface-font', 'Interface font', 'var(--ss-system)', 'Enter a CSS font stack.'),
  text('content-font', 'Markdown font', 'var(--ss-plex)'),
  text('heading-font', 'Heading font', 'var(--font-text)'),
  text('mono-font', 'Monospace font', 'var(--ss-mono)'),
  slider('body-size', 'Body size', 16, 12, 26, 1, 'px'),
  slider('line-height', 'Line height', 1.65, 1.2, 2.2, 0.05),
  slider('body-weight', 'Body weight', 400, 300, 600, 50),
  slider('bold-modifier', 'Added bold weight', 250, 100, 350, 50),
  slider('italic-weight', 'Italic weight', 400, 300, 650, 50),
  number('letter-spacing', 'Body letter spacing', 0, 'em'),
  slider('paragraph-spacing', 'Reading View paragraph spacing', 0.8, 0, 2, 0.1, 'rem'),
  slider('heading-spacing', 'Reading View heading spacing', 1.45, 0.25, 3, 0.05, 'em'),
  slider('line-width', 'Readable line width', 720, 520, 960, 20, 'px'),
  group('headings', 'Headings', 2),
  slider('heading-weight', 'Weight', 600, 400, 800, 50),
  number('heading-letter-spacing', 'Letter spacing', -0.015, 'em'),
  ...headingSizes.map((size, index) => number('h' + (index + 1) + '-size', 'H' + (index + 1) + ' size', size, 'em')),
  group('view-typography', 'Per-view overrides', 2),
  ...['Reading', 'Editor'].flatMap((mode) => {
    const id = mode.toLowerCase();
    return [
      text(id + '-font', mode + ' font', '', 'Enter a CSS font stack. Reset to share the main font.'),
      text(id + '-size', mode + ' body size', '', 'Enter a CSS size such as 17px. Reset to share the main size.'),
      text(id + '-leading', mode + ' line height', '', 'Enter a unitless value such as 1.7. Reset to share the main line height.'),
      text(id + '-letter-spacing', mode + ' letter spacing', '', 'Enter a CSS length such as 0.02em. Reset to share the main spacing.'),
    ];
  }),

  group('markdown', 'Markdown'),
  ...[
    ['bold', 'Bold'], ['italic', 'Italic'], ['bold-italic', 'Bold italic'], ['heading', 'Headings'],
    ['link', 'Internal links'], ['external-link', 'External links'], ['highlight', 'Highlight background'],
    ['highlight-text', 'Highlight text'], ['tag-fg', 'Tag text'], ['tag-bg', 'Tag background'],
    ['quote', 'Blockquote text'], ['quote-rule', 'Blockquote rule'],
  ].map(([id, title]) => appearanceColor(id, title)),
  color('unresolved-link', 'Unresolved internal links', '#4B6475', '#A1B5C2'),
  color('checkbox-fill', 'Completed checkbox', appearances.light.accent, appearances.dark.accent),
  color('checkbox-rule', 'Pending checkbox outline', appearances.light.faint, appearances.dark.faint),
  color('strike', 'Strikethrough', appearances.light.muted, appearances.dark.muted),
  color('list-marker', 'List markers', appearances.light.muted, appearances.dark.muted),
  color('table-rule', 'Table rules', appearances.light.border, appearances.dark.border),
  slider('tag-radius', 'Tag radius', 4, 0, 12, 1, 'px'),
  slider('quote-width', 'Quote rule width', 2, 0, 6, 1, 'px'),
  slider('list-indent', 'List indent', 2, 1, 3, 0.25, 'em'),
  slider('callout-saturation', 'Callout color strength', 65, 0, 100, 5, '%'),

  group('inline-code', 'Inline code'),
  menu('inline-style', 'Style', [
    ['inline-subtle', 'Subtle background'], ['inline-color', 'Color only'], ['inline-outline', 'Thin outline'],
    ['inline-tint', 'Tinted background'], ['inline-terminal', 'Terminal-inspired'],
  ]),
  ...[['inline-fg', 'Foreground'], ['inline-bg', 'Background'], ['inline-border', 'Outline color']]
    .map(([id, title]) => appearanceColor(id, title)),
  slider('inline-radius', 'Radius', 4, 0, 8, 1, 'px'),
  slider('inline-pad', 'Horizontal padding', 0.3, 0, 0.7, 0.05, 'em'),
  slider('inline-size', 'Font size', 0.88, 0.75, 1.1, 0.01, 'em'),
  slider('inline-weight', 'Font weight', 450, 300, 700, 50),

  group('code-blocks', 'Code blocks'),
  menu('code-palette', 'Syntax palette', [
    ['code-auto', 'Soft Syntax · follow appearance'],
    ...palettes.map(({ id, label }) => ['code-' + id, label]),
  ], 'Each palette includes its own code background and works with either app appearance.'),
  color('code-bg', 'Background override', '#F6F6F6', '#272727', syntaxHelp),
  color('code-border', 'Border override', '#D2D2D2', '#464646', syntaxHelp),
  slider('code-border-width', 'Border width', 1, 0, 3, 1, 'px'),
  slider('code-radius', 'Radius', 6, 0, 12, 1, 'px'),
  slider('code-pad-x', 'Horizontal padding', 1, 0.25, 2, 0.05, 'em'),
  slider('code-pad-y', 'Vertical padding', 0.85, 0, 1.5, 0.05, 'em'),
  text('block-font', 'Block font', '', 'Reset to use the main monospace font. Enter a CSS font stack.'),
  slider('code-size', 'Font size', 0.87, 0.75, 1.15, 0.01, 'em'),
  slider('code-leading', 'Line height', 1.6, 1.15, 2.2, 0.05),
  slider('tab-size', 'Visual tab width', 4, 2, 8, 1),
  setting('ligatures', 'Programming ligatures', 'variable-select', {
    default: 'none', options: [{ label: 'Off', value: 'none' }, { label: 'On', value: 'normal' }],
  }),
  toggle('code-labels', 'Show Reading View language labels', 'Live Preview uses Obsidian’s built-in language and copy control.'),
  toggle('code-wrap', 'Wrap code in Reading View'),
  toggle('copy-visible', 'Always show Reading View copy button', 'The native button also appears on hover and keyboard focus.'),
  slider('copy-size', 'Copy control text size', 0.72, 0.6, 1, 0.02, 'rem'),
  slider('copy-icon-size', 'Copy icon size', 14, 12, 20, 1, 'px'),
  group('tokens', 'Individual token overrides', 2),
  ...syntaxRoles.map((role) => color('token-' + role,
    role[0].toUpperCase() + role.slice(1), palettes[1].colors[role], palettes[0].colors[role], syntaxHelp)),

  group('editor', 'Editor'),
  menu('delimiters', 'Visible Markdown delimiters', [
    ['delimiter-native', 'Obsidian visibility'], ['delimiter-active', 'Emphasize on active line'],
    ['delimiter-hover', 'Emphasize on hovered line'],
  ], 'Live Preview decides which markers exist. Switch to Source Mode to see all Markdown syntax.'),
  appearanceColor('delimiter', 'Delimiter color'),
  color('delimiter-emphasis', 'Emphasized delimiter', appearances.light.link, appearances.dark.link),
  color('active-line', 'Active line color', '#F7F7F7', '#272727', 'Applies to Markdown lines. Fenced code uses a palette-relative tint.'),
  color('caret', 'Caret color', appearances.light.text, appearances.dark.text),
  toggle('no-active-line', 'Disable active line highlight'),
  toggle('no-indent-guides', 'Hide indentation guides'),
];
