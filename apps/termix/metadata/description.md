# Termix

**Termix** is a modern, lightweight, self-hosted alternative to Termius — giving you full SSH terminal access, a drag-and-drop SFTP file manager, SSH tunneling, and server stats directly in your browser.

## What Is Pre-Tuned in This Package?

- **Direct Host Access Ready:** Configured with `host.docker.internal:host-gateway` so you can immediately add your own Runtipi host / Raspberry Pi as an SSH & SFTP target without extra networking hacks.
- **Reverse Proxy Ready:** Runs cleanly behind Runtipi's Traefik reverse proxy with full HTTPS and WebSocket support — access your server's terminal securely from any browser.
- **Lightweight Single Container:** Multi-arch `arm64` & `amd64` with automatic persistent secret generation inside `/app/data`.

## Connecting to Your Runtipi Host / Raspberry Pi

1. Open Termix and create your admin account (enable 2FA in settings for extra security).
2. Add a new SSH host with hostname **`host.docker.internal`** (or your host LAN IP) and port **`22`**.
3. Authenticate with your host username/password or SSH private key.
