# Beszel

**Beszel** is an ultra-lightweight (~15 MB RAM) server monitoring hub that tracks historical CPU, memory, disk I/O, temperature, network throughput, and per-container Docker stats — ideal for Raspberry Pi and homelab nodes.

## Highlights

- **Minimal Footprint:** Built in Go with zero heavy time-series database overhead.
- **Pre-Configured `APP_URL`:** Automatically wired to your Runtipi domain/protocol so alert links work out of the box.
- **Multi-Host Ready:** Monitor your local Runtipi server as well as any remote VPS or Raspberry Pi by deploying `henrygd/beszel-agent` and pasting the SSH public key shown when adding a system in the Beszel Hub UI.
