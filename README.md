# PromptParcel

**Turn your files into AI-ready knowledge.**

A free, browser-only document compiler that combines supported files into one clean Markdown or plain-text document. File contents are processed locally; PromptParcel does not receive your documents.

## Phase 1 support
- PDF: page-by-page selectable-text extraction, page markers, page-range selection, repeated short header/footer and page-number cleanup.
- Excel: XLSX and XLS workbook extraction with worksheet names, Markdown tables and first-10,000-row previews. Larger sheets show a truncation notice.
- CSV: parsed into Markdown tables or retained as CSV text in plain-text output.
- TXT, Markdown, JSON, HTML and supported code/text files: UTF-8 decoding with Windows-1252 fallback.
- Magic-byte checks for PDF, ZIP-based workbooks, legacy XLS and common image formats, with text validation for text-based formats.
- Cleaning: Unicode NFKC normalisation, soft-hyphen/form-feed removal, whitespace cleanup and conservative paragraph reflow.
- Quality warnings for suspiciously low readable-character ratios, replacement characters and pages with little selectable text.
- Markdown or plain-text output, optional table of contents, PDF page markers, source previews, extraction report, copy and download.

## Limits
- 10 files per workspace; 100 MB per file; 1,000 pages per PDF.
- Excel preview: first 10,000 rows per worksheet. Larger sheets show a clear truncation notice.
- OCR is not included. Scanned PDFs and images need selectable text to extract reliably.
- DOCX and PPTX are not supported in this phase.
- Browser memory and device performance may constrain large workbooks and combined outputs.

## Run locally
Open index.html in a modern browser. No build step is required. Internet access is needed for PDF.js and SheetJS CDN libraries.

## Deploy
Connect the repository to Cloudflare Pages and use the repository root as the build output directory. No build command is required.

## Privacy
Documents are processed in browser memory and are not uploaded to a PromptParcel backend. The app loads PDF.js and SheetJS from their CDNs. Clearing the workspace releases the app's references, but browser memory cannot be securely wiped on demand. See privacy.html.

## Important
- Markdown conversion alone does not guarantee token savings. Savings come from removing redundant or unnecessary content, not changing the file extension.
- PDF layouts, multi-column reading order, tables and mathematical notation may not extract perfectly. Always inspect output before relying on it or sending it to an AI provider.
- Token counts are approximate (characters divided by four), not model-specific tokenizer results.
