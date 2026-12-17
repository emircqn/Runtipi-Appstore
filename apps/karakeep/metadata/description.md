# Karakeep

**Karakeep** (formerly Hoarder) is a self-hosted bookmark and read-it-later app for links, articles, images, PDFs, and quick notes. It includes official iOS and Android apps alongside Chrome and Firefox extensions.

![Karakeep preview](https://raw.githubusercontent.com/karakeep-app/karakeep/main/screenshots/homepage.png)

## Included in This Package

- **Official Headless Chrome:** Uses multi-arch `ghcr.io/karakeep-app/karakeep-chrome:release` with `init: true` for reliable full-page screenshots and archives on `arm64` and `amd64`.
- **Meilisearch Included:** Ships with `getmeili/meilisearch` and an auto-generated master key for instant full-text search.
- **Optional AI Tagging:** Add an OpenAI API key or a local Ollama URL in Runtipi settings, or leave both blank to run without AI.
