---
title: Docker-Compose
---

Every docker-container we build, can be easily loaded using a docker-compose file.

This is the same file our container tests use as their base, so the stack (including any dependencies such as a database) is known to start.
The `x-forgetool` block is only metadata for our tooling and is ignored by docker compose.
Optional dependencies and env-vars are commented out.

Please do check the application source for installation instructions and any env-vars and ports that are not managed/created by us.

Source: [{{ SOURCE }}]({{ SOURCE }})

## docker-compose.yaml

```yaml
name: plex-playlist-sync
services:
  plex-playlist-sync:
    cap_drop:
      - ALL
    container_name: plex-playlist-sync
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADD_PLAYLIST_DESCRIPTION: "1"
      ADD_PLAYLIST_POSTER: "1"
      APPEND_INSTEAD_OF_SYNC: "0"
      DEEZER_PLAYLIST_ID: ""
      DEEZER_USER_ID: ""
      PLEX_TOKEN: ""
      PLEX_URL: ""
      SECONDS_TO_WAIT: "86400"
      SPOTIFY_CLIENT_ID: ""
      SPOTIFY_CLIENT_SECRET: ""
      SPOTIFY_USER_ID: ""
      TZ: Etc/UTC
      WRITE_MISSING_AS_CSV: "0"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/plex-playlist-sync:1.0.2
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/plex-playlist-sync/config
        target: /config
        read_only: false
```
