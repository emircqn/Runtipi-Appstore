# Kan

**Kan** (`kan.bn`) is a clean, fast, open-source alternative to Trello for managing personal projects, homelab tasks, and team Kanban boards.

## What Is Pre-Tuned in This Package?

- **Automated Database Migrations:** Runs the official `kan-migrate` init container automatically before the app starts, waiting on a healthy PostgreSQL 15 database.
- **Email/Password Login Ready:** Pre-configured with `NEXT_PUBLIC_ALLOW_CREDENTIALS=true`, auto-generated `BETTER_AUTH_SECRET`, and a convenient **Disable Public Signups** toggle in Runtipi settings once your admin account is created.
