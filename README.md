# Soft Syntax

An Obsidian theme for working in Markdown. Soft Syntax pairs a quiet workspace with recognizable formatting, compact inline code, and syntax palettes you can choose independently of the note’s appearance.

[Download the latest release](https://github.com/martinnacimiento/soft-syntax-theme/releases/latest) · [Try the preview note](Soft%20Syntax%20Preview.md) · [Read the design notes](DESIGN.md)

![Dark Live Preview showing colored folder indentation guides, an active line number, Markdown formatting, a warning callout, and TypeScript](screenshots/dark-live-preview.png)

## Install

1. Download the **Soft Syntax** ZIP from the [latest release](https://github.com/martinnacimiento/soft-syntax-theme/releases/latest) and unzip it.
2. Copy the extracted `Soft Syntax` folder into your vault’s `.obsidian/themes/` directory. On macOS, press **⌘⇧.** in Finder to show hidden folders. Use your vault’s configuration override folder if you set one.
3. Open **Settings → Appearance → Themes** and select **Soft Syntax**. **Base color scheme** switches between graphite Dark and pure-white Classic Light.

To install from source, create the `Soft Syntax` folder and copy [theme.css](theme.css) and [manifest.json](manifest.json) into it. Repeat the installation for each vault where you want to use the theme.

### Install the fonts (optional)

Soft Syntax uses local fonts. To match the screenshots, download and install these families on your system if you don’t already have them. The theme uses your system’s sans-serif and monospace fonts as fallbacks.

- **IBM Plex Sans** for notes and headings. [Download from Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans)
- **JetBrains Mono** for inline code and code blocks. [Download from JetBrains](https://www.jetbrains.com/lp/mono/)

On macOS, unzip the downloads, open the font files in Finder, and click **Install** in Font Book. Quit and reopen Obsidian after installing. To use the theme’s font choices, clear any custom **Text font** or **Monospace font** overrides in **Settings → Appearance**. [Apple’s Font Book instructions](https://support.apple.com/guide/font-book/fntbk1000/mac)

## Appearances

| Classic Light | Warm Light |
| --- | --- |
| ![Classic Light with a Markdown table and GitHub Dark syntax highlighting](screenshots/classic-light.png) | ![Warm Light with a Mermaid flowchart, a callout, and a pie chart](screenshots/warm-light.png) |
| White notes and an independently selected dark code palette. | Paper-toned notes with coordinated Mermaid colors. |

All screenshots use a fictional demo vault.

## Customize

The theme works with its defaults. To customize it, install and enable [Style Settings](https://community.obsidian.md/plugins/obsidian-style-settings), then open **Settings → Style Settings → Soft Syntax**.

| Setting | What it controls |
| --- | --- |
| **Appearance** | Note and sidebar colors, file explorer density, and the depth-colored indentation guides. Choose **Warm Light** here while Obsidian uses a light base scheme. |
| **Typography** | Interface, Markdown, heading, and code fonts. Reading View and the editor can use separate sizes, fonts, and line heights. |
| **Markdown** | Emphasis, links, tags, highlights, and callouts. |
| **Inline code** | Five treatments, including subtle background, color only, and thin outline. |
| **Code blocks** | Eleven explicit palettes, including GitHub, Nord, and Catppuccin. You can also follow the app appearance, override token colors, or wrap code in Reading View. |
| **Editor** | Active-line highlight, caret color, visible Markdown delimiters, and indentation guides. |

### Editor and diagram details

- Enable **Show line number** in Obsidian’s editor settings to see the active line number highlighted alongside the text cursor.
- In Live Preview, right-click a rendered callout title to choose **Callout type**. The theme uses Obsidian’s built-in icons and fold controls.
- On Obsidian 1.15 and later, rendered Mermaid diagrams use the theme’s neutral node surfaces, muted connectors, and coordinated chart colors. Individual diagrams can still specify their own styles.
- Reading View code blocks have native copy controls and scroll horizontally by default. Live Preview and Source Mode use the editor’s own wrapping and delimiter behavior.

<details>
<summary>Optional pointer-based line number highlight</summary>

The desktop companion highlights the matching line number when you move the mouse over an editor row. Copy [its `main.js`](line-number-hover/main.js) and [its `manifest.json`](line-number-hover/manifest.json) into `.obsidian/plugins/soft-syntax-line-number-hover/`, reload Obsidian, and enable **Soft Syntax Line Number Hover** in **Community plugins**. The active-line highlight follows the text cursor through the theme itself.

</details>

## Develop

The distributable [theme.css](theme.css) is generated from `src/`. Run `node build.mjs` to rebuild it or `node build.mjs --check` to verify the checked-in file. The build uses only Node’s standard library.

Use the [preview note](Soft%20Syntax%20Preview.md) to check Markdown, code fences, and Mermaid diagrams. See [DESIGN.md](DESIGN.md) for the color tokens, palette sources, and verification details.
