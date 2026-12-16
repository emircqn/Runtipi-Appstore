# Jellyfin

**Jellyfin** is a completely free, open-source media system with no subscriptions, tracking, or paywalls. Stream your movies, TV shows, and music to any phone, TV, or browser.

## Highlights

- **Shared Media Mounted:** `${ROOT_FOLDER_HOST}/media/data` is pre-mounted at `/media/data` so your media files are immediately ready in Jellyfin libraries and accessible via FileBrowser Quantum.
- **Auto Published URL:** Automatically sets `JELLYFIN_PublishedServerUrl` to your configured Runtipi domain or LAN address.
- **Optional Hardware Transcoding:** If your host has an Intel/AMD GPU (`/dev/dri`), you can pass it through cleanly via Runtipi's **User Config** tab:

  ```yaml
  services:
    jellyfin:
      devices:
        - /dev/dri:/dev/dri
  ```
