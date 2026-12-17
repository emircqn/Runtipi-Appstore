# FileBrowser Quantum

**FileBrowser Quantum** is a fast, actively maintained web file manager written in Go. Browse, edit, upload, and search server files with rich media previews, WebDAV, and 2FA/OIDC support.

![FileBrowser Quantum preview](https://filebrowserquantum.com/images/generated/listing/view-mode-normal-dark.jpg)

## Included in This Package

- **Pre-Mounted Runtipi Folders:** Access your core directories immediately under `/runtipi`:
  - `/runtipi/media` for shared media (Jellyfin, Immich, Syncthing)
  - `/runtipi/app-data` for persistent application data
  - `/runtipi/user-config` for custom app Compose and environment overrides
- **Instant Indexing:** Real-time SQLite index keeps search fast even across large media libraries.

## Quick Setup

1. Check the container logs on first boot (or try default credentials `admin` / `admin`).
2. Sign in and set a strong admin password right away.
