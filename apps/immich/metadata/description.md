# Immich

**Immich** is a high-performance, self-hosted photo and video management solution built as a privacy-first alternative to Google Photos.

## Highlights

- **Clean Native `x-runtipi` Stack:** Runs the official `immich-server`, `immich-machine-learning`, `redis:7.4-alpine`, and VectorChord `postgres` with proper healthchecks and auto-generated secrets.
- **Shared Media Storage:** Photos and videos are stored cleanly under `${ROOT_FOLDER_HOST}/media/data/images/immich`, easily browsable via FileBrowser Quantum and straightforward to back up.
- **Mobile Apps Included:** Official iOS and Android apps support background photo/video backup, local/remote server auto-switching, and facial/semantic search.
- **ARM64 & AMD64 Ready:** Works on Raspberry Pi 4/5 (4GB–8GB+) as well as x86_64 servers.
