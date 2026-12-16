# Syncthing

**Syncthing** is a continuous, encrypted peer-to-peer file synchronization tool that syncs folders directly between your phone, laptop, desktop, and homelab — no external cloud required.

## Highlights

- **Sync Ports Included:** Exposes TCP/UDP `22000` (sync protocol) and UDP `21027` (local LAN discovery) automatically alongside the Web UI.
- **Shared Media Integration:** Mounts `${ROOT_FOLDER_HOST}/media/data/syncthing` so synced folders are easily accessible from FileBrowser Quantum and Jellyfin.
- **Security Tip:** After opening the Web UI for the first time, set a GUI username and password in **Actions → Settings → GUI**.
