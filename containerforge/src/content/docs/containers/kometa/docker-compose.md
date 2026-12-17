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
name: kometa
services:
  kometa:
    cap_drop:
      - ALL
    container_name: kometa
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      KOMETA_NO_MISSING: "false"
      KOMETA_NO_VERIFY_SSL: "false"
      KOMETA_RUN: "false"
      KOMETA_TIMES: "05:00"
      TZ: Etc/UTC
      UMASK: "002"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/kometa:2.5.5
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/kometa/app
        target: /app
        read_only: false
      - type: bind
        source: /mnt/tank/apps/kometa/config
        target: /config
        read_only: false
```
