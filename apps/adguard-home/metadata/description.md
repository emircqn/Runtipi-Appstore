# AdGuard Home

**AdGuard Home** is a network-wide ad and tracker blocking DNS server — ideal for eliminating ads on every device in your home and routing local `*.tipi.lan` Runtipi domains.

## Highlights

- **Pre-Seeded Configuration:** Comes ready on port `80` internally (mapped to your Runtipi port/domain) with DNS-over-HTTPS upstream (`Quad9`) and trusted Runtipi proxy ranges configured.
- **Local Domain Rewrites:** Go to **Filters → DNS rewrites** and add `*.tipi.lan` pointing to your Runtipi host LAN IP to unlock clean local HTTPS domains for all your apps.
- **Port 53 Notice:** Make sure `systemd-resolved` stub listener is disabled on Ubuntu/Debian hosts if port `53` is already in use, or specify your LAN IP in the `Network Interface` field.
