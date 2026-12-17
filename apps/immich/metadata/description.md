# Immich

**Immich** is a high-performance, self-hosted photo and video backup platform built as a private alternative to Google Photos. Back up media automatically from iOS and Android with AI face recognition and semantic search.

![Immich preview](https://raw.githubusercontent.com/immich-app/immich/main/design/immich-screenshots.png)

## Included in This Package

- **Complete Native Stack:** Runs official `immich-server`, `immich-machine-learning`, `redis:7.4-alpine`, and VectorChord PostgreSQL with healthchecks and random secrets.
- **Shared Media Storage:** Saves photos and videos under `${ROOT_FOLDER_HOST}/media/data/images/immich` for easy browsing and backups.
- **Mobile Auto-Switch:** Official iOS and Android apps support background uploads and automatic switching between local Wi-Fi and remote URLs.
