# Shlink

**Shlink** is a fast, self-hosted URL shortener for creating custom branded links (`https://go.example.com/abc`), generating dynamic QR codes, and tracking privacy-friendly visit analytics.

![Shlink preview](https://raw.githubusercontent.com/shlinkio/shlink-web-client/main/shlink-web-client.gif)

## Included in This Package

- **Auto-Generated API Key:** Creates `SHLINK_INITIAL_API_KEY` automatically on install so you can start managing links without CLI commands.
- **PostgreSQL 17 Backend:** Persistent storage with healthchecks and randomized database credentials.

## Quick Setup

1. Find your generated `SHLINK_INITIAL_API_KEY` in `app.env` (via **Runtipi Dashboard → Files**).
2. Open the browser-based [Shlink Web Client](https://app.shlink.io), add your Shlink server URL, and paste your API key.
