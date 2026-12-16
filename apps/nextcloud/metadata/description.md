# Nextcloud (Pre-Tuned All-Green Edition)

**Nextcloud** is a self-hosted cloud storage, calendar, contacts, and collaboration platform — using the **100% official `nextcloud` Docker image**, pre-configured so your Administration Overview checks pass cleanly on any hardware.

## What Is Pre-Tuned in This Package?

- **Hardware-Adaptive Settings:** Choose your `PHP Memory Limit` (`512M` for Raspberry Pi 2–4GB up to `4G` for servers) and `Max Upload File Size` (`2G` / `10G` / `32G`) right in the Runtipi install form.
- **OPcache Tuned:** Ships with `php-tuning.ini` (`memory_consumption=128`, `interned_strings_buffer=32`, JIT enabled) to eliminate PHP OPcache warnings without wasting RAM.
- **Modern Database & Cache:** Runs **PostgreSQL 17** and **Redis 7.4** with auto-generated random passwords and Docker healthchecks (no hardcoded credentials).
- **Reverse Proxy & DAV Ready:** Full Runtipi v4 `TRUSTED_PROXIES` (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), Traefik **HSTS** headers, and `.well-known/carddav` & `.well-known/caldav` redirects.
- **Background Cron Included:** Dedicated `cron` container keeps background tasks running reliably.
- **Phone Region & Maintenance Window:** Dynamically read from your Runtipi settings — change them anytime without editing files manually.
