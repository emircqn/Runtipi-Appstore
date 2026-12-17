# AdGuard Home

**AdGuard Home** blocks ads, trackers, and malicious domains across every device on your network. It also acts as a local DNS server so you can route internal homelab domains like `*.tipi.lan`.

![AdGuard Home preview](https://cdn.adguard.com/public/Adguard/Common/adguard_home.gif)

## Included in This Package

- **Ready-to-Use Config:** Pre-seeded with Quad9 DNS-over-HTTPS upstreams and trusted Runtipi proxy ranges.
- **Local DNS Rewrites:** Supports custom local rules for clean HTTPS access to your self-hosted apps.
- **Flexible Port Binding:** Optional `Network Interface` field lets you bind DNS ports (`53`/`853`) to a specific host IP if needed.

## Quick Setup

1. If port `53` is already taken by `systemd-resolved` on Ubuntu or Debian, disable the stub listener or bind your LAN IP in **Network Interface**.
2. Open **Filters → DNS rewrites** and add `*.tipi.lan` pointing to your server's LAN IP for local Runtipi domains.
