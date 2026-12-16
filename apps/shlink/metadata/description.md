# Shlink

**Shlink** is a fast, self-hosted URL shortener that lets you create custom branded short links (`https://go.example.com/abc`), generate dynamic QR codes, and view privacy-friendly visit analytics.

## What Is Pre-Tuned in This Package?

- **Initial API Key Auto-Generated:** Automatically creates `SHLINK_INITIAL_API_KEY` on first install (viewable in your app's `app.env` via Runtipi Dashboard → Files) — no CLI commands needed to start managing links!
- **PostgreSQL 17 + Healthcheck:** Clean persistent storage with randomized database credentials.
- **Easy Web Management:** Connect your Shlink server URL (`https://go.example.com`) and your `SHLINK_INITIAL_API_KEY` inside the official [Shlink Web Client](https://app.shlink.io) (runs purely in your browser).
