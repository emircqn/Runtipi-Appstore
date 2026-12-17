# Home Assistant

**Home Assistant** is an open-source smart home platform focused on local control and privacy. Connect thousands of smart devices, build custom dashboards, and automate your home without relying on the cloud.

![Home Assistant preview](https://www.home-assistant.io/images/frontpage/hero_screenshot.png)

## Included in This Package

- **HACS Pre-Installed:** An init container automatically installs the latest official [HACS](https://hacs.xyz) release into `/config/custom_components/hacs` on first boot.
- **Reverse Proxy Ready:** Pre-seeded `configuration.yaml` trusts Runtipi and Docker subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `127.0.0.1`, `::1`) so you avoid `400 Bad Request` errors.
- **Host D-Bus Mounted:** Mounts `/run/dbus` read-only for Bluetooth and host integration support.

## Quick Setup (Activating HACS)

1. Complete the Home Assistant onboarding wizard.
2. Go to **Settings → Devices & Services → Add Integration**.
3. Search for **HACS**, accept the prompts, and link your GitHub account.
