# Vaultwarden

**Vaultwarden** is an ultra-lightweight (~25 MB RAM) Bitwarden-compatible password manager written in Rust. Use the official Bitwarden iOS, Android, desktop, and browser extension clients pointed directly at your own server.

## What Is Pre-Tuned in This Package?

- **Automatic `DOMAIN` Wiring:** Sets `DOMAIN` automatically from your Runtipi address so WebAuthn passkeys, email invites, and attachments work reliably.
- **Easy Signup Lock:** Create your account on first launch, then toggle **Allow New User Signups** off right inside Runtipi's app settings.
- **HTTPS Required by Browsers:** Like all WebCrypto password vaults, expose Vaultwarden over HTTPS (public domain or local `*.tipi.lan` CA) so browser login works smoothly.
