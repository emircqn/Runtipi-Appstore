# Ntfy

**Ntfy** lets you send instant push notifications to your phone (iOS & Android) or desktop from any script or homelab app with a single `curl` command.

## What Is Pre-Tuned in This Package?

- **Reverse Proxy & iOS Relay Ready:** Pre-configured with `NTFY_BEHIND_PROXY=true`, `NTFY_BASE_URL`, and `NTFY_UPSTREAM_BASE_URL=https://ntfy.sh` so instant iOS Apple Push (APNs) notifications work reliably out of the box.
- **Persistent Cache & Attachments:** Messages and file attachments persist across restarts inside `${APP_DATA_DIR}/data/cache`.
- **Pairs Perfectly With:** **Home Assistant**, **Uptime Kuma**, and **Beszel** for instant homelab alerts.
