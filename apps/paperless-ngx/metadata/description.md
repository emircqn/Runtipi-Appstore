# Paperless-ngx

**Paperless-ngx** turns paper receipts, invoices, contracts, and PDFs into a fast, searchable digital archive with automatic OCR, smart tagging, and mobile scanning apps.

![Paperless-ngx preview](https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/docs/assets/screenshots/documents-smallcards.png)

## Included in This Package

- **Multi-Language OCR:** Set `OCR Language(s)` (such as `eng`, `eng+tur`, or `eng+deu`) and extra Tesseract language packs directly in the Runtipi install form.
- **Randomized Secrets:** Auto-generates a 64-character `PAPERLESS_SECRET_KEY` and a random PostgreSQL 17 password.
- **Proxy & CSRF Configured:** Trusts your public domain, local `.tipi.lan` domain, and LAN address automatically.
- **Optional Office Parsing:** Includes Gotenberg and Apache Tika ready to toggle on for `.docx`, `.xlsx`, and `.odt` files.
