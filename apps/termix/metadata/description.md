# Termix

**Termix** is a modern, self-hosted server management platform with tabbed SSH terminals, an SFTP file manager, Docker container control, host metrics, and SSH tunneling right in your browser.

![Termix preview](https://raw.githubusercontent.com/Termix-SSH/Termix/main/.github/readme/overview.jpg)

## Included in This Package

- **Direct Host Access:** Configured with `host.docker.internal:host-gateway` so you can connect to your own Runtipi host or Raspberry Pi right away.
- **Reverse Proxy Ready:** Works smoothly behind Traefik with full HTTPS and WebSocket support.
- **Single Lightweight Container:** Multi-arch `arm64` and `amd64` with persistent configuration in `/app/data`.

## Quick Setup

1. Open Termix, finish the workspace setup, and enable 2FA in account settings.
2. Add your host under **Hosts** using your server LAN IP (or `host.docker.internal`), port `22`, and your SSH username with a password or SSH key.
