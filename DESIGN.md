# Soft Syntax design

## Reading and editing

Inkdrop informed the editorial rhythm and the balance between Markdown syntax and prose. AI Engineering from Scratch informed the compact treatment of inline code and technical examples. Designed to Scale informed the use of color to distinguish information inside a mostly neutral interface. Impeccable’s design guidance prompted a review for unnecessary decoration and unclear hierarchy. The result keeps Obsidian’s navigation and controls, uses six neutral heading sizes, and gives inline code a compact baseline-aligned treatment. The code palette adds the strongest color where readers need to scan for meaning. [Inkdrop](https://www.inkdrop.app/) · [AI Engineering from Scratch](https://aiengineeringfromscratch.com/how-to-learn) · [Designed to Scale](https://designed-to-scale.vercel.app/) · [Impeccable](https://impeccable.style/docs/)

## Appearance tokens

| Role | Dark | Classic Light | Warm Light |
| --- | --- | --- | --- |
| Note | `#202020` | `#FFFFFF` | `#F7F4EC` |
| Sidebar | `#191919` | `#F5F5F5` | `#EFEBE2` |
| Normal text | `#D4D4D4` | `#303030` | `#36332D` |
| Muted text | `#999999` | `#707070` | `#6F695F` |
| Faint text | `#898989` | `#6E6E6E` | `#6E675B` |
| Heading | `#E9E9E9` | `#232323` | `#292720` |
| Bold | `#C9B5E1` | `#79549F` | `#744E90` |
| Italic | `#D5BA96` | `#91652F` | `#855924` |
| Bold italic | `#DBB6CF` | `#8C4D77` | `#84466C` |
| Links | `#A5C4D8` | `#376C8B` | `#365F79` |
| Inline code text | `#B0C7AA` | `#487141` | `#42663A` |
| Inline code surface | `#303030` | `#F0F0F0` | `#EDE9E0` |
| Highlight surface | `#514630` | `#F5EAC8` | `#EEE1BD` |
| Tag surface | `#2A343B` | `#EAF0F4` | `#E5EBEC` |
| Border | `#414141` | `#DEDEDE` | `#DED9CE` |
| Hover | `#303030` | `#EBEBEB` | `#E8E3D9` |

The theme uses the system UI font for controls, IBM Plex Sans for Markdown, and JetBrains Mono for code. Prose defaults to 16px, 1.65 line height, and a 720px measure when Obsidian’s readable line length is enabled. Headings use weight 600 with sizes from 1.85em to 0.95em. Reading View uses a 0.8rem paragraph margin. Inline code defaults to 0.88em with a 4px radius and horizontal padding only where it helps. Code fences use 0.87em and 1.6 line height.

## Theme structure

- `appearance.mjs` supplies the three app palettes, and `foundations.css` maps them to Obsidian’s variables for chrome and interaction.
- `markdown.css`, `callouts.css`, `code.css`, and `editor.css` scope styling to Obsidian’s Markdown surfaces and editor states. Native layout, controls, and focus behavior stay in place.
- `palettes.mjs` defines the semantic vocabulary and palette values. Each explicit palette sets a code background, scheme, and role colors. A themed override takes precedence over the role value for its app appearance.
- `syntax.mjs` maps each role to Prism selectors inside Reading View fences and CodeMirror selectors inside editor fences. Extend it when an Obsidian parser exposes a useful class. Add a palette to `palettes.mjs` to publish it in the Style Settings menu on rebuild.
- `settings.mjs` generates a documented Style Settings comment. CSS fallbacks keep the default theme available without the plugin.

Obsidian exposes stable CSS variables for most elements. Inline code, visible Markdown delimiters, and finer syntax roles need selectors. CodeMirror and Prism emit different markup, and either can group distinct semantic roles or expose fewer roles for a language. The theme colors the tokens each renderer emits. [Obsidian theme guidelines](https://docs.obsidian.md/Themes/App%20themes/Theme%20guidelines) · [Obsidian code variables](https://github.com/obsidianmd/obsidian-developer-docs/blob/main/en/Reference/CSS%20variables/Editor/Code.md) · [Style Settings format](https://github.com/community-archive/obsidian-style-settings)

A companion plugin could implement block-relative line numbers or change how Live Preview conceals delimiters. Either feature needs awareness of document positions, selections, wrapping, and virtualized lines. Default and active/hover emphasis are CSS states, and Source Mode already exposes the source text. This release keeps those reliable native behaviors. [Obsidian editor extension documentation](https://docs.obsidian.md/Plugins/Editor/Editor%20extensions)

The optional line number hover companion registers a CodeMirror view extension. The gutter and editing surface render separately, so the extension finds the visible gutter element at the pointer’s height and applies a temporary class. It uses the native gutter’s geometry for wrapped lines and scrolling. The theme CSS sets the color, and direct gutter hover also works with the theme alone.

## Callouts

Callouts read as marginal notes. A thin neutral rule groups the title and body on the note’s own surface. The body lines up with the title text, and native icons carry the semantic colors. Warnings and errors also tint their titles so they stand out in a run of notes. Aliases share their type’s color, and Obsidian supplies the icons, fold controls and type menu. [Impeccable’s guide to reducing visual noise](https://impeccable.style/docs/quieter/)

Verified in Reading View and Live Preview across all three appearances, with an additional narrow Reading View check. The callout accents maintain at least 6.08:1 contrast against the default note surfaces at every color-strength setting.

## Mermaid diagrams

Obsidian 1.15 and later renders Mermaid using Pele. Soft Syntax leaves the diagram on the note surface and uses the note font for labels. Node surfaces follow the neutral sidebar and page tones, connectors use muted text, and corners use the compact radius from the inline code scale. Charts draw from the same categorical tones used in Markdown and callouts. The theme controls renderer variables so a diagram can still define its own color when it carries meaning. [Obsidian’s Pele integration](https://obsidian.md/changelog/2026-11-02-desktop-v1.15.0/) · [Impeccable’s color guide](https://impeccable.style/docs/colorize/)

## Palette provenance

Soft Syntax and the ChatGPT-inspired palettes use original semantic mappings. The ChatGPT-inspired colors are an approximation. The listed upstream projects are sources for the other color values. A few foregrounds are adjusted for contrast on the chosen backgrounds, notably comments and some accent colors. The theme uses color values and its own CSS rules.

| Palette | Source |
| --- | --- |
| GitHub Dark and Light | [Primer GitHub VS Code theme](https://github.com/primer/github-vscode-theme) |
| One Dark | [Atom One Dark syntax colors](https://github.com/atom/one-dark-syntax/blob/master/styles/colors.less) |
| Tokyo Night | [Tokyo Night theme](https://github.com/tokyo-night/tokyo-night-vscode-theme) |
| Nord | [Nord colors and palettes](https://www.nordtheme.com/docs/colors-and-palettes/) |
| Catppuccin Mocha | [Catppuccin style guide](https://github.com/catppuccin/catppuccin/blob/main/docs/style-guide.md) |
| Dracula | [Dracula color palette](https://draculatheme.com/contribute#color-palette) |

## Verification

Tested in Obsidian 1.15.1 on macOS using an isolated vault. The rendering matrix covered all 12 code selections, including automatic Soft Syntax, across the three appearances and the three Markdown modes. It checked the app surface, code surface, code color scheme, and a rendered keyword in each combination. All 119 Style Settings entries loaded without validation warnings. The theme also loaded with Style Settings disabled.

Visually reviewed Classic Light Reading View with a dark code palette, Warm Light Source Mode with a light code palette, and Dark Live Preview. Verified all ten Reading View code samples emit Prism tokens, the native copy button reveals on keyboard focus and receives the original code text, Reading View scrolls or wraps as selected, and a token override resets to the active palette. macOS and the Obsidian renderer both resolved **IBM Plex Sans** and **JetBrains Mono** by their family names.

The checked default Markdown and interface foreground/background pairs reached at least 4.54:1. The checked syntax token colors reached at least 4.52:1 across the preset and active-line surfaces. These checks covered the shipped defaults on desktop.
