# Beszel

**Beszel** is an ultra-lightweight (~15 MB RAM) monitoring hub that tracks CPU, memory, disk I/O, temperature, network traffic, and per-container Docker statistics across all your servers.

![Beszel preview](https://henrygd-assets.b-cdn.net/beszel/screenshot.png)

## Included in This Package

- **Tiny Footprint:** Written in Go with no heavy time-series database overhead, ideal for Raspberry Pi.
- **Auto-Wired URL:** Sets `APP_URL` from your Runtipi domain so alert and dashboard links work immediately.
- **Multi-Host Monitoring:** Add your local server or any remote VPS by running `henrygd/beszel-agent` with the public key shown in the Hub UI.
