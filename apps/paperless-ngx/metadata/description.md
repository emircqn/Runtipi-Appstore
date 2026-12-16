# Paperless-ngx

**Paperless-ngx** transforms receipts, invoices, contracts, and PDFs into a fast, searchable digital archive with automatic OCR, tagging, and mobile scanning support (via Paperless Mobile on iOS & Android).

## What Is Pre-Tuned in This Package?

- **Multi-Language OCR Ready:** Configure `OCR Language(s)` (e.g. `eng`, `eng+tur`, `eng+deu`) and extra Tesseract language packs directly from the Runtipi install form.
- **Secure Randomized Credentials:** Auto-generates a 64-char `PAPERLESS_SECRET_KEY` and a random PostgreSQL 17 password (no hardcoded defaults).
- **CSRF & Proxy Configured:** Automatically trusts your public domain, local `.tipi.lan` domain, and LAN IP:port.
- **Optional Office Document Parsing:** Ships with Gotenberg & Apache Tika ready to toggle on whenever you want `.docx`/`.xlsx`/`.odt` support.
