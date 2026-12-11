# PromptParcel

**Turn your files into AI-ready knowledge.**

A browser-based document converter that combines supported files into one clean Markdown or plain-text document. Core file contents are processed locally in the browser.

## Phase 1 features
- Multiple file selection and drag-and-drop
- PDF text extraction with page markers (selectable text only; no OCR)
- Excel workbook extraction with worksheet names, row counts and selectable row ranges
- CSV, TXT, Markdown and supported text/code file conversion
- Faithful conversion or basic whitespace cleanup
- Selectable Markdown (.md) or plain text (.txt) output
- Preview, copy and download
- File ordering, removal, dark/light themes
- Approximate output word, character and token statistics

## Supported formats
PDF, XLSX, XLS, CSV, TXT, MD, Markdown, JSON, JS, MJS, CJS, TS, TSX, JSX, PY, HTML, CSS, SCSS, SQL, XML, YAML, TOML, SH, LOG, INI, JAVA, C, CPP, GO, RS, PHP, RB, SWIFT and KT.

## Current limits
- 30 files per workspace
- 15 MB per file
- 30 MB total workspace
- Excel initial extraction: first 1,000 rows per worksheet; additional extraction in chunks of up to 5,000 rows
- PDF extraction requires selectable text; scanned-image OCR is not included
- Token counts are rough estimates, not model-specific tokenizer results

## Run locally
Open index.html in a modern browser. No build step or package installation is required. Internet access is needed to load PDF.js and SheetJS from their CDNs.

## Deploy
Connect this repository to Cloudflare Pages and use the repository root as the build output directory. No build command is required.

## Privacy
Selected file contents are processed in browser memory and are not sent to a PromptParcel backend. The page loads Google Fonts, PDF.js from cdnjs and SheetJS from the official SheetJS CDN. Review privacy.html for details.

## Important notes
- Markdown conversion alone does not guarantee token savings. The default cleanup normalises whitespace and extraction noise without semantic summarisation.
- Always review output for completeness before relying on it or sharing it with an AI provider.
- Large files may be constrained by available browser memory.

## Status
Phase 1 implementation. Validate with representative PDF, Excel, CSV, TXT and Markdown files in desktop and mobile browsers.
