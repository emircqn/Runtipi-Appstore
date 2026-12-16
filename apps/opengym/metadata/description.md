# openGym

**openGym** is a fast, privacy-first, self-hosted gym workout and body-weight tracker with no ads and no subscriptions. Plan your weekly routines, log sets (including supersets and cardio), visualize muscle fatigue maps, import history from Strong/Hevy/FitNotes, and sync across devices.

## What's Pre-Configured

- **Automatic Passkey Domain Wiring:** `RP_ID` and `ORIGIN` automatically bind to your Runtipi domain (`${APP_DOMAIN}`), so WebAuthn passkeys and mobile pairing work out of the box over HTTPS.
- **First-User Admin Enabled:** `FIRST_USER_ADMIN=1` automatically grants admin privileges to the very first profile created on a fresh instance (unlocking the Admin Dashboard and invite code generator in Settings).
- **Zero External Database Needed:** All user profiles, passkeys, workout logs, and custom exercise media persist cleanly in `${APP_DATA_DIR}/data/data`.
- **Single-Origin Reverse Proxy:** The bundled unprivileged Nginx frontend serves the React PWA, built-in exercise animations, and proxies `/api` cleanly to `opengym-api`.

## Setup Notes

### 1. Passkeys & HTTPS (Recommended)

Modern browsers only allow **Passkeys (WebAuthn)** over **HTTPS** (or `http://localhost`). Expose openGym on your domain in Runtipi (e.g. `gym.example.com`) so passkey sign-in works seamlessly from both desktop and mobile browsers.

If you prefer accessing openGym over a plain HTTP LAN IP without HTTPS, toggle **Enable Password Sign-In** in Runtipi's app settings.

### 2. Locking Down Signups

1. Create your own profile first (it automatically becomes **Admin**).
2. Enable **Invite-Only Signups** in Runtipi's app settings to require invite codes (generated in **Settings → Admin dashboard**) for any future accounts.

### 3. Connecting the Mobile App (Android / WearOS)

1. Sign in to your openGym web instance in a browser.
2. Open **Settings → Account → Pair the mobile app** to generate a short one-time pairing code.
3. Download the openGym Android app from [opengym.ch](https://opengym.ch) or [GitHub Releases](https://github.com/DuarteSantos8/openGym/releases), enter your server URL (`https://gym.example.com`), and redeem the code.
