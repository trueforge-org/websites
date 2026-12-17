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
name: retrobot
services:
  retrobot:
    cap_drop:
      - ALL
    container_name: retrobot
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DISCORD_TOKEN: ""
      MAX_WORKERS: ""
      MAX_WORKERS_PER_GAME: "3"
      RECORDING_FRAMERATE: "30"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/retrobot:d04ddd8
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/retrobot/config
        target: /config
        read_only: false
```
