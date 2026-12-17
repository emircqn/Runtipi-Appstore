# Arcane

**Arcane** is a modern, fast Docker management dashboard. Inspect running containers, stream live logs, manage volumes and networks, and clean up unused images from one interface.

![Arcane preview](https://raw.githubusercontent.com/getarcaneapp/arcane/main/.github/assets/arcane-dash-v3-dark.jpg)

## Included in This Package

- **Arcane v3 Image:** Uses the official multi-arch `ghcr.io/getarcaneapp/manager` image with `cgroup: host` enabled.
- **Auto-Generated Secrets:** Creates `ARCANE_ENCRYPTION_KEY` and wires `ARCANE_APP_URL` automatically on install.
- **Full Host Visibility:** Mounts the Docker socket for real-time container control and resource tracking.

## Quick Setup

1. On first startup, Arcane creates the `arcane` user and writes the initial password to `${APP_DATA_DIR}/data/initial-admin-password`.
2. Sign in and immediately change the password, or restrict access to your LAN or Tailscale network.
