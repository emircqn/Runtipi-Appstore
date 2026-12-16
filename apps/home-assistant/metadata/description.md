# Home Assistant (HACS Pre-Installed)

**Home Assistant** is an open-source home automation platform that puts local control and privacy first.

## What Is Pre-Tuned in This Package?

- **HACS Ready Out of the Box:** On first install, a lightweight init container automatically downloads and installs the latest official [HACS](https://hacs.xyz) release into `/config/custom_components/hacs`. No SSH or manual scripts required.
- **Zero `400: Bad Request` Proxy Errors:** `configuration.yaml` comes pre-seeded with `use_x_forwarded_for: true` and trusted Docker/Runtipi subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `127.0.0.1`, `::1`).
- **D-Bus Mounted:** `/run/dbus` is mounted read-only for Bluetooth and host integration compatibility.
- **ARM64 & AMD64 Ready:** Works smoothly on Raspberry Pi 4/5 and x86_64 servers.

## Activating HACS After First Boot

1. Finish the Home Assistant onboarding wizard.
2. Go to **Settings → Devices & Services → Add Integration**.
3. Search for **HACS**, accept the acknowledgments, and authenticate with your GitHub account.
