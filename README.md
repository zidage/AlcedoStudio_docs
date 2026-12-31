# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

Default locale is **简体中文** (`zh-Hans`). The tutorials for AltRaw 0.3.8 and the complete v0.2.0 to v0.3.8 release archive are available in Chinese and English (`en`).

The 0.3.8 tutorials were checked from the top-level QML files down (`Main.qml`, `WorkspaceHost.qml`, `LibraryWorkspace.qml`, `EditorWorkspace.qml`) against application commit `50833fd75`. `docs/developer/tutorial-source-map.md` lists the QML files behind each page.

## Interface demos

Tutorials use interactive HTML/CSS/React demos instead of screenshots, with labels that follow the page locale.

- `src/components/AppMocks/`: the 0.3.8 demos (editor layout, Inspect cards, color probe, comparison, AI Denoise progress, RAW Decode, ALDRT, tone curve, selective color, AI masks, ranges, presets, sidebar, Import Folder, Project Maintenance, thumbnail marks, GPU error dialog, settings). Import them with `import {EditorShellMock} from '@site/src/components/AppMocks';`. The example photo is generated in `scene.ts`; the scopes, the navigator and the color probe read its pixels, so their numbers agree.
- `src/components/InterfaceMock/` and `src/components/SourceMocks/`: the older static schematics that some pages still use.

Each label is a `['中文', 'English']` pair taken from the app's `alcedo_main_zh_CN.ts`. Do not use the middle dot character in labels or text.

## Installation

```bash
npm install
```

## Local Development

`docusaurus start` only serves **one** locale at a time. Visiting `/en/` while the Chinese dev server is running returns 404.

```bash
# Chinese (default) — http://localhost:3000/AlcedoStudio_docs/
npm start

# English — http://localhost:3000/AlcedoStudio_docs/en/
npm run start:en
```

To preview **both** locales together (as on GitHub Pages):

```bash
npm run preview
```

Then open:

- Chinese: `http://localhost:3000/AlcedoStudio_docs/`
- English: `http://localhost:3000/AlcedoStudio_docs/en/`

## Build

```bash
npm run build
```

This command generates static content into the `build` directory (including `build/en/` for English).

## Deployment

Using SSH:

```bash
USE_SSH=true npm run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

## Export memory guide

Download the `export-memory` artifact from an AltRaw C++ CI run. Extract the CSV and run
`node scripts/import-export-memory.cjs /path/to/export-memory.csv <full-AltRaw-commit-SHA>`.
The importer checks the case list and each VRAM/RAM grid before replacing the shared
data for both languages. Only the current policy appears in the guide. The two model
lifetime controls stay in the test artifact. Check the new tables with `npm run typecheck`
and `npm run build`.
