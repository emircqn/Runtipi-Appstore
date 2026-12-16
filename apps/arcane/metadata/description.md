# Arcane (v3)

**Arcane** is a modern, fast, and visually polished Docker management dashboard — a fresh alternative to Portainer for viewing live container logs, inspecting networks/volumes, and pruning unused images.

## Highlights

- **Arcane v3 Ready:** Uses the official v3 `ghcr.io/getarcaneapp/manager` image with auto-generated `ARCANE_ENCRYPTION_KEY`, `ARCANE_APP_URL`, and `cgroup: host`.
- **First Login:** On initial startup, Arcane creates username `arcane` and writes a generated initial password to `${APP_DATA_DIR}/data/initial-admin-password` (also visible via FileBrowser Quantum or container logs).
- **Security Tip:** Because Arcane mounts the Docker socket, protect it with a strong password or keep access restricted to your LAN / Tailscale network.
