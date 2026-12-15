# Grade Calculator

An independent, bilingual academic planning tool with WAM planning, unit assessment tracking, final exam calculations, local grade storage and backup/restore.

## Project status

V1.4.0 includes the web app, PWA installation guide, Electron wrapper and automated test builds. The original README.txt describes the initial manual setup. Follow this page for the current workflow.

Run `npm test` with Node 24. No dependencies are required for the tests. Install development dependencies with `npm install` to use `npm start`. Use `npm run dist:mac` on macOS or `npm run dist:win` on Windows for local builds.

## Distribution

Relevant pushes to main and manual runs on main build two DMGs and two NSIS installers. Each run resolves one dependency lock and shares it across the four jobs. Check the Actions results for a successful publish step before distributing files. Test releases use ad hoc macOS signatures without Apple notarization and unsigned Windows installers. Do not disable system security protections. Compare downloads with SHA256SUMS.txt.

Deploy the extracted Netlify-Website.zip from the chosen successful release to the existing [Netlify site](https://unrivaled-biscotti-cce74a.netlify.app/). The raw website directory has inactive desktop links until the build injects a release tag. Website deployment remains separate from GitHub publishing.

Browser and desktop data use separate local storage. Export a backup before moving between them. Backup JSON contains private information in plain text. The course catalog uses a Netlify proxy or a public GitHub CSV, with a local cache and optional manual import.

## Project structure

- `website/`: web and PWA interface
- `main.cjs`: Electron desktop entry point
- `package.json`: build configuration
- `build/`: application icons
- `scripts/`: website preparation script
- `.github/workflows/build.yml`: automated macOS and Windows builds

## Privacy and distribution

Personal grades are stored locally; do not commit personal backup files or credentials. This is an independent student tool, not an official Monash University application. Desktop test builds require installation testing and appropriate signing before public distribution.
