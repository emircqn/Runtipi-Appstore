# Vaultwarden

**Vaultwarden** is an ultra-lightweight (~25 MB RAM) Bitwarden-compatible password manager written in Rust. Point official Bitwarden iOS, Android, desktop, and browser extension clients directly to your own server.

![Vaultwarden preview](https://bitwarden.com/assets/2xTpSA11EOCzx8VIuVffcF/0fa785431000dece4cb16f84139fca3f/2026-10-12_15-45-22.png)

## Included in This Package

- **Automatic Domain Wiring:** Sets `DOMAIN` from your Runtipi address so passkeys, attachments, and sync work reliably.
- **Built-In Signup Lock:** Toggle **Allow New User Signups** off in Runtipi settings right after creating your account.
- **HTTPS Ready:** Expose over HTTPS (public domain or local `*.tipi.lan`) as required by browser WebCrypto APIs.
