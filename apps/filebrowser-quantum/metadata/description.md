# FileBrowser Quantum

**FileBrowser Quantum** is the actively maintained, high-performance successor to classic File Browser — written in Go with real-time indexing, modern UI, rich media previews, WebDAV, and 2FA/OIDC support.

## Pre-Mounted Runtipi Directories

Out of the box, FileBrowser Quantum exposes your core Runtipi folders under `/runtipi`:

- `/runtipi/media` — Shared media library (Jellyfin, Immich, Syncthing)
- `/runtipi/app-data` — Persistent application data folders
- `/runtipi/user-config` — Custom per-app Compose and environment overrides

## First Login

On initial startup, check the container logs (or default credentials `admin` / `admin` depending on release) and immediately set a strong password.
