# openGym

**openGym** is a privacy-first, self-hosted gym workout and body-weight tracker with no ads or subscriptions. Plan weekly routines, log sets (including supersets and cardio), track muscle fatigue maps, and import history from Strong, Hevy, or FitNotes.

![openGym preview](https://raw.githubusercontent.com/DuarteSantos8/openGym/main/assets/readme/hero-dark.png)

## Included in This Package

- **Automatic Passkey Wiring:** Binds `RP_ID` and `ORIGIN` directly to your Runtipi domain (`${APP_DOMAIN}`) for seamless WebAuthn passkeys over HTTPS.
- **First-User Admin:** `FIRST_USER_ADMIN=1` automatically promotes the first profile created to admin with full dashboard and invite-code controls.
- **Zero External Database:** Stores profiles, passkeys, workout history, and custom exercise media cleanly inside `${APP_DATA_DIR}/data/data`.

## Quick Setup

1. Expose openGym on an HTTPS domain in Runtipi so passkeys work on desktop and mobile browsers. For plain HTTP LAN access, enable **Enable Password Sign-In** in Runtipi settings.
2. Create your first profile (it becomes **Admin**), then optionally turn on **Invite-Only Signups** in Runtipi settings.
3. To connect the Android or WearOS app, open **Settings → Account → Pair the mobile app** in your browser and enter the pairing code in the app.
