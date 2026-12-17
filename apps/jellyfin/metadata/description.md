# Jellyfin

**Jellyfin** is a free, open-source media server with no subscriptions, tracking, or paywalls. Organize and stream your movies, TV shows, and music to phones, smart TVs, and web browsers.

![Jellyfin preview](https://jellyfin.org/assets/images/10.8-home-4a73a92bf90d1eeffa5081201ca9c7bb.png)

## Included in This Package

- **Shared Media Mounted:** Pre-mounts `${ROOT_FOLDER_HOST}/media/data` at `/media/data` so your media libraries are ready immediately.
- **Auto Published URL:** Sets `JELLYFIN_PublishedServerUrl` from your Runtipi domain or LAN address automatically.

## Quick Setup (Optional GPU Transcoding)

If your server has an Intel or AMD GPU (`/dev/dri`), enable hardware transcoding via Runtipi's **User Config** tab:

```yaml
services:
  jellyfin:
    devices:
      - /dev/dri:/dev/dri
```
