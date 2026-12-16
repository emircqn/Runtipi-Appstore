# BentoPDF

**BentoPDF** is a privacy-first, open-source PDF toolkit running **100% inside your browser via WebAssembly**. Merge, split, rotate, compress, watermark, sign, and convert PDFs without ever uploading sensitive files anywhere.

## Highlights

- **Clean Self-Hosted Build (`bentopdf-simple`):** Strips marketing pages and drops you straight into the PDF tools.
- **Zero Server Load:** All processing runs on your client browser — uses virtually zero CPU or RAM on a Raspberry Pi.
- **IPv4-Safe Nginx:** Pre-configured with `DISABLE_IPV6=true` to avoid IPv6 bind issues on IPv4-only Docker hosts.
