# Grade Calculator

An independent, bilingual academic planning tool with WAM planning, unit assessment tracking, final exam calculations, local grade storage and backup/restore.

## Project status

Repository initialized. The prepared v1.4 desktop source and GitHub Actions configuration still need to be imported from the complete `Grade_Calculator_Desktop_Build.zip` project. No installers have been built or released yet.

## Planned structure

- `website/`: web and PWA interface
- `main.cjs`: Electron desktop entry point
- `package.json`: build configuration
- `build/`: application icons
- `scripts/`: website preparation script
- `.github/workflows/build.yml`: manually triggered macOS and Windows builds

## Privacy and distribution

Personal grades are stored locally; do not commit personal backup files or credentials. This is an independent student tool, not an official Monash University application. Desktop test builds require installation testing and appropriate signing before public distribution.
