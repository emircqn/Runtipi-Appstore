# Nextcloud

**Nextcloud** is a complete self-hosted cloud platform for files, calendars, contacts, and collaboration. This package uses the official `nextcloud` image pre-configured so your Administration Overview checks stay green on any hardware.

![Nextcloud preview](https://raw.githubusercontent.com/nextcloud/screenshots/master/files/Files%20Sharing.png)

## Included in This Package

- **Hardware-Adaptive Limits:** Select your `PHP Memory Limit` (`512M` for Raspberry Pi up to `4G` for larger servers) and `Max Upload File Size` (`2G`, `10G`, or `32G`) during install.
- **OPcache & JIT Tuned:** Includes `php-tuning.ini` (`memory_consumption=128`, `interned_strings_buffer=32`) to eliminate PHP OPcache warnings.
- **Modern Database & Cache:** Runs PostgreSQL 17, Redis 7.4, and a dedicated `cron` container with randomized passwords and healthchecks.
- **Proxy, HSTS & DAV Ready:** Pre-configured with Runtipi `TRUSTED_PROXIES`, Traefik HSTS headers, `.well-known/carddav` and `.well-known/caldav` redirects, phone region, and maintenance window settings.
