# Syncthing

**Syncthing** keeps folders continuously synchronized directly between your phone, laptop, desktop, and homelab with end-to-end encryption and no external cloud.

![Syncthing preview](https://raw.githubusercontent.com/syncthing/docs/main/intro/gui1.png)

## Included in This Package

- **Sync Ports Exposed:** Automatically opens TCP/UDP `22000` (sync protocol) and UDP `21027` (local discovery) alongside the Web UI.
- **Shared Media Integration:** Mounts `${ROOT_FOLDER_HOST}/media/data/syncthing` so synced files are easy to browse in FileBrowser Quantum or Jellyfin.

## Quick Setup

1. Open the Syncthing Web UI after installation.
2. Go to **Actions → Settings → GUI** and set a username and password to protect the dashboard.
