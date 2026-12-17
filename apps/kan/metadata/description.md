# Kan

**Kan** (`kan.bn`) is a clean, fast, open-source alternative to Trello for managing personal projects, homelab tasks, and team Kanban boards.

![Kan preview](https://github.com/user-attachments/assets/8490104a-cd5d-49de-afc2-152fd8a93119)

## Included in This Package

- **Automated Migrations:** Runs the official `kan-migrate` init container before startup against a healthy PostgreSQL 15 database.
- **Email & Password Login Ready:** Pre-configured with `NEXT_PUBLIC_ALLOW_CREDENTIALS=true` and an auto-generated `BETTER_AUTH_SECRET`.
- **Signup Control:** Includes a **Disable Public Signups** toggle in Runtipi settings to lock registration after creating your account.
