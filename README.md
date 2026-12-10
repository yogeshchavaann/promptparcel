# PromptParcel

**Gather. Package. Prompt.**

A privacy-first, browser-based utility that combines supported text and code files into one organised AI context bundle.

## Features
- Multi-file drag-and-drop and file picker
- Local text extraction (no file-content uploads)
- File ordering and removal
- Custom task instructions
- Structured Markdown bundle preview
- Approximate token estimate
- Copy to clipboard and Markdown download
- Dark and light themes
- Responsive layout

## Supported formats
TXT, MD, JSON, CSV, JS, MJS, CJS, TS, TSX, JSX, PY, HTML, CSS, SCSS, SQL, XML, YAML, TOML, SH, LOG, INI, JAVA, C, CPP, GO, RUST, PHP, RUBY, SWIFT and Kotlin source extensions.

## Limits
- 30 files per workspace
- 2 MB per file
- 10 MB total workspace
- Text-based formats only in this MVP

## Run locally
Open `index.html` in a modern browser. No build step or package installation is required.

## Deploy
Connect this repository to Cloudflare Pages and use the repository root as the build output directory. No build command is required.

## Privacy
Selected file contents are read using the browser File API and processed in memory. They are not sent to a PromptParcel backend. The current site imports Google Fonts, which may cause a browser request to Google's font service. Review the privacy page before making additional third-party integrations.

## Important token-count note
The displayed token count is a rough character-based estimate, not an exact count from a particular model's tokenizer.

## Status
Early MVP. Test with non-sensitive sample files before relying on it for important workflows.
