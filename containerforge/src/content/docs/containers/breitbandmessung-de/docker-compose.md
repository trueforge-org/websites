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
name: breitbandmessung-de
services:
  breitbandmessung-de:
    cap_drop:
      - ALL
    container_name: breitbandmessung-de
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      EXPORT_PATH: /config/export
      START_HEADLESS: "true"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/breitbandmessung-de:4cd4038a826b01ff433534f36f6a130fb7ac9635
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/breitbandmessung-de/config
        target: /config
        read_only: false
```
