# Ntfy

**Ntfy** lets you send instant push notifications to iOS, Android, and desktop from any script or homelab app with a single `curl` request.

![Ntfy preview](https://raw.githubusercontent.com/binwiederhier/ntfy/main/.github/images/screenshot-web-detail.png)

## Included in This Package

- **Reverse Proxy & iOS Ready:** Configured with `NTFY_BEHIND_PROXY=true`, `NTFY_BASE_URL`, and `NTFY_UPSTREAM_BASE_URL=https://ntfy.sh` so Apple Push (APNs) notifications work reliably.
- **Persistent Cache:** Stores message history and file attachments under `${APP_DATA_DIR}/data/cache`.
- **Homelab Integrations:** Works seamlessly as an alert target for Home Assistant, Uptime Kuma, and Beszel.
