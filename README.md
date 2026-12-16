<div align="center">

<img src="./assets/banner.png" alt="Runtipi App Store — Curated Community Apps for Homelab" width="88%" />

<br />
<br />

<p>
  <a href="https://runtipi.io"><img src="https://img.shields.io/badge/Runtipi-v4.7%2B-ef4444?style=for-the-badge&logo=docker&logoColor=white" alt="Runtipi v4.7+" /></a>
  <img src="https://img.shields.io/badge/Compose-Native%20x--runtipi-f59e0b?style=for-the-badge&logo=yaml&logoColor=white" alt="Native x-runtipi Compose" />
  <img src="https://img.shields.io/badge/Arch-ARM64%20%7C%20AMD64-c51a4a?style=for-the-badge&logo=raspberrypi&logoColor=white" alt="ARM64 and AMD64" />
  <img src="https://img.shields.io/badge/Apps-20%20Curated-22c55e?style=for-the-badge" alt="20 Curated Apps" />
</p>

<p>
  <em>Install once. Everything works cleanly out of the box — no forum-hunting to fix admin warnings, reverse-proxy errors, or missing plugins.</em>
</p>

<p>
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-why-this-store">Why This Store?</a> •
  <a href="#-available-apps">Available Apps</a> •
  <a href="#-trust--maintenance-policy">Trust Policy</a> •
  <a href="#-request-an-app-or-report-an-issue">Request an App</a>
</p>

</div>

---

## 🔗 Store URL (Copy & Paste)

```text
https://github.com/emircqn/runtipi-appstore
```

> [!TIP]
> When adding this store in Runtipi, use **`emircqn`** (or any short name up to 16 characters) so your local domains (`<app>-emircqn.tipi.lan`) and `app-data/` paths stay short and clean.

---

## ✨ Why This Store?

Many default Docker templates drop you into a fresh install full of red admin warnings, reverse-proxy `400 Bad Request` errors, outdated database versions, or manual terminal steps.

This store is built around one simple goal: **clean, lightweight, ready-to-use homelab apps tested on real hardware — from Raspberry Pi (`arm64`) to full `amd64` servers.**

| Feature                | Typical Templates                                          | This App Store                                               |
| :--------------------- | :--------------------------------------------------------- | :----------------------------------------------------------- |
| **Post-install fixes** | Manual `trusted_proxies`, OPcache, cron, HSTS & DAV tweaks | **Pre-configured out of the box**                            |
| **Essential add-ons**  | SSH in and run bootstrap scripts manually (e.g. HACS)      | **Batteries included** where it matters                      |
| **Hardware scaling**   | One-size-fits-all memory limits or `amd64`-only images     | **ARM64 (Raspberry Pi) & AMD64** with configurable limits    |
| **Modern stack**       | Abandoned clients, legacy DBs, hardcoded passwords         | **Up-to-date images, Postgres 17 / Redis 7, random secrets** |
| **Compose format**     | Legacy JSON + Traefik boilerplate                          | **100% Native `x-runtipi` YAML (`v4.7+`)**                   |

---

## 🚀 Quick Start

### Option 1 — Via Runtipi Web UI _(Recommended)_

1. Open your **Runtipi Dashboard** and navigate to **Settings → App Stores**.
2. Click **`Add appstore`** at the bottom right.
3. Fill in the fields:
   - **Name:** `emircqn`
   - **URL:** `https://github.com/emircqn/runtipi-appstore`
4. Click **Save** — all 20 apps will immediately appear in your **App Store**!

### Option 2 — Via Runtipi CLI

```bash
sudo ./runtipi-cli appstore add emircqn https://github.com/emircqn/runtipi-appstore
sudo ./runtipi-cli appstore update
```

> [!NOTE]
> Requires **Runtipi `v4.7.0` or newer** for native `x-runtipi` Docker Compose support. Multi-store URN isolation ensures apps in this store never conflict with apps installed from the official store or other community stores.

---

## 📦 Available Apps

<!-- APPS_COUNT_START -->
> **20 curated apps** available — all supporting native `x-runtipi` Compose (`v4.7+`) and tested for both `arm64` (Raspberry Pi) and `amd64`.
<!-- APPS_COUNT_END -->

<!-- APPS_LIST_START -->
|                                                   Logo                                                    | App                                                                   |        Version        | Category                  |      Arch       | Description                                                                                           |
| :-------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------- | :-------------------: | :------------------------ | :-------------: | :---------------------------------------------------------------------------------------------------- |
|        <img src="apps/adguard-home/metadata/logo.jpg" alt="AdGuard Home" width="48" height="48" />        | [**AdGuard Home**](https://adguard.com/en/adguard-home/overview.html) |       `v1.0.2`        | `network` `security`      | `arm64` `amd64` | Network-wide ad & tracker blocker with local DNS rewrites for your homelab.                           |
|              <img src="apps/arcane/metadata/logo.jpg" alt="Arcane" width="48" height="48" />              | [**Arcane**](https://getarcane.app)                                   |       `v3.3.1`        | `development` `utilities` | `arm64` `amd64` | Modern, sleek Docker management interface for containers, images, volumes, and logs.                  |
|            <img src="apps/bentopdf/metadata/logo.jpg" alt="BentoPDF" width="48" height="48" />            | [**BentoPDF**](https://bentopdf.com)                                  |       `2.8.12`        | `utilities`               | `arm64` `amd64` | Privacy-first browser-based PDF toolkit (merge, split, compress, convert) with zero server CPU load.  |
|              <img src="apps/beszel/metadata/logo.jpg" alt="Beszel" width="48" height="48" />              | [**Beszel**](https://beszel.dev)                                      |       `0.21.2`        | `utilities` `network`     | `arm64` `amd64` | Ultra-lightweight server and Docker resource monitoring hub (~15 MB RAM).                             |
| <img src="apps/filebrowser-quantum/metadata/logo.jpg" alt="FileBrowser Quantum" width="48" height="48" /> | [**FileBrowser Quantum**](https://filebrowserquantum.com)             |     `2.1-stable`      | `utilities`               | `arm64` `amd64` | Fast, modern self-hosted web file manager with instant search and Runtipi directories pre-mounted.    |
|      <img src="apps/home-assistant/metadata/logo.jpg" alt="Home Assistant" width="48" height="48" />      | [**Home Assistant**](https://www.home-assistant.io/)                  |      `2026.12.2`      | `automation`              | `arm64` `amd64` | Open-source home automation with HACS pre-installed and reverse proxy ready.                          |
|              <img src="apps/immich/metadata/logo.jpg" alt="Immich" width="48" height="48" />              | [**Immich**](https://immich.app/)                                     |       `v3.4.2`        | `photography` `data`      | `arm64` `amd64` | High-performance self-hosted photo and video management solution.                                     |
|            <img src="apps/it-tools/metadata/logo.jpg" alt="IT-Tools" width="48" height="48" />            | [**IT-Tools**](https://it-tools.tech/)                                |       `latest`        | `development` `utilities` | `arm64` `amd64` | Collection of 100+ handy browser-based tools for developers and homelabbers.                          |
|            <img src="apps/jellyfin/metadata/logo.jpg" alt="Jellyfin" width="48" height="48" />            | [**Jellyfin**](https://jellyfin.org/)                                 | `version-12.2ubu2604` | `media`                   | `arm64` `amd64` | Free and open-source media server for movies, TV shows, and music.                                    |
|                 <img src="apps/kan/metadata/logo.jpg" alt="Kan" width="48" height="48" />                 | [**Kan**](https://kan.bn)                                             |        `0.9.0`        | `utilities`               | `arm64` `amd64` | Modern, sleek open-source Trello alternative for Kanban boards and project tracking.                  |
|            <img src="apps/karakeep/metadata/logo.jpg" alt="Karakeep" width="48" height="48" />            | [**Karakeep**](https://karakeep.com)                                  |       `0.36.0`        | `utilities` `ai`          | `arm64` `amd64` | Bookmark-everything app for links, articles, images, and PDFs with AI tagging and iOS/Android apps.   |
|           <img src="apps/nextcloud/metadata/logo.jpg" alt="Nextcloud" width="48" height="48" />           | [**Nextcloud**](https://nextcloud.com)                                |       `35.0.4`        | `data`                    | `arm64` `amd64` | Official Nextcloud pre-tuned with OPcache, Redis, Postgres 17, Cron, and zero admin warnings.         |
|                <img src="apps/ntfy/metadata/logo.jpg" alt="Ntfy" width="48" height="48" />                | [**Ntfy**](https://ntfy.sh/)                                          |       `v2.38.4`       | `utilities`               | `arm64` `amd64` | Simple HTTP-based pub-sub push notification server with official iOS & Android apps.                  |
|             <img src="apps/opengym/metadata/logo.jpg" alt="openGym" width="48" height="48" />             | [**openGym**](https://opengym.ch)                                     |        `1.4.7`        | `utilities`               | `arm64` `amd64` | Self-hosted gym workout, routine, and body-weight tracker with passkey login and mobile sync.         |
|       <img src="apps/paperless-ngx/metadata/logo.jpg" alt="Paperless-ngx" width="48" height="48" />       | [**Paperless-ngx**](https://docs.paperless-ngx.com/)                  |        `3.6.0`        | `utilities` `data`        | `arm64` `amd64` | Document management vault with automatic multi-language OCR, full-text search, and mobile apps.       |
|              <img src="apps/shlink/metadata/logo.jpg" alt="Shlink" width="48" height="48" />              | [**Shlink**](https://shlink.io/)                                      |        `5.1.9`        | `utilities` `network`     | `arm64` `amd64` | Self-hosted URL shortener with click analytics, QR codes, and auto-generated initial API key.         |
|           <img src="apps/syncthing/metadata/logo.jpg" alt="Syncthing" width="48" height="48" />           | [**Syncthing**](https://syncthing.net)                                |        `2.2.0`        | `data` `utilities`        | `arm64` `amd64` | Continuous, encrypted peer-to-peer file synchronization across all your devices.                      |
|              <img src="apps/termix/metadata/logo.jpg" alt="Termix" width="48" height="48" />              | [**Termix**](https://termix.site)                                     |       `26.12.1`       | `development` `utilities` | `arm64` `amd64` | Modern self-hosted Web SSH, SFTP file manager, and server management platform.                        |
|         <img src="apps/uptime-kuma/metadata/logo.jpg" alt="Uptime Kuma" width="48" height="48" />         | [**Uptime Kuma**](https://uptime.kuma.pet/)                           |          `2`          | `utilities` `network`     | `arm64` `amd64` | Self-hosted uptime monitoring tool (v2) with Docker container health tracking and instant alerts.     |
|         <img src="apps/vaultwarden/metadata/logo.jpg" alt="Vaultwarden" width="48" height="48" />         | [**Vaultwarden**](https://github.com/dani-garcia/vaultwarden)         |       `1.37.5`        | `security` `utilities`    | `arm64` `amd64` | Lightweight, Rust-based self-hosted password manager 100% compatible with official Bitwarden clients. |
<!-- APPS_LIST_END -->

---

## 🛡️ Trust & Maintenance Policy

Runtipi rightly reminds everyone: _"Make sure you trust the appstores you add!"_ Here is our commitment to every homelabber using this store:

- **Official Upstream Images Only:** Every service uses verified upstream images with explicitly pinned versions wherever available — no mystery third-party forks.
- **Automated Validation on Every Change:** Every app is checked against `@runtipi/common` schemas (`appInfoSchema` and `dynamicComposeSchemaYaml`), unique port rules, and metadata integrity in CI.
- **Safe Database Upgrades:** Core database and cache containers (PostgreSQL, Redis, Meilisearch) are version-locked in `apps-policy.json` so automated updates never corrupt your data.
- **Transparent Deprecation Window:** Deprecated apps remain available for **at least 30 days** with clear notice before removal, and app IDs are never silently reused.
- **Zero Hardcoded Passwords:** Every database, cache, API key, and auth secret is automatically randomized per installation.

---

## 💡 Request an App or Report an Issue

- **Request a new app:** Open an Issue using the **App Request** template with the project's GitHub/Docker link and any pre-tuning suggestions.
- **Report a bug or warning:** Open an Issue with your Runtipi version, host architecture (`arm64` or `amd64`), and container logs.

---

<div align="center">

<sub>Maintained by <a href="https://github.com/emircqn">emircqn</a> for the <a href="https://runtipi.io">Runtipi</a> &amp; self-hosting community • Independently maintained (not affiliated with Runtipi)</sub>

</div>
