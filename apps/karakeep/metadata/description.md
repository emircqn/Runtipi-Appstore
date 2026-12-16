# Karakeep

**Karakeep** (formerly Hoarder) is a self-hosted bookmark-everything and read-it-later app for links, articles, images, PDFs, and quick notes — complete with official **iOS & Android mobile apps** and Chrome/Firefox browser extensions.

## What Is Pre-Tuned in This Package?

- **Modern 2026 Chrome Companion:** Uses the official multi-arch `ghcr.io/karakeep-app/karakeep-chrome:release` (replacing deprecated `alpine-chrome`) with `init: true` for clean full-page screenshots and archives on both `arm64` and `amd64`.
- **Meilisearch Included:** Ships with `getmeili/meilisearch:v1.55.0` and an automatically generated master key for instant full-text search.
- **Optional AI Tagging:** Plug in an OpenAI API key or a local Ollama server anytime from Runtipi's app settings — or leave both blank for zero-AI operation.
