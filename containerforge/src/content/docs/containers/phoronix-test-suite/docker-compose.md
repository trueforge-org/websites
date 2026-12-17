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
name: phoronix-test-suite
services:
  phoronix-test-suite:
    cap_drop:
      - ALL
    container_name: phoronix-test-suite
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      PTS_DOWNLOAD_CACHE_OVERRIDE: /config/download-cache
      PTS_USER_PATH_OVERRIDE: /config/pts
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/phoronix-test-suite:10.8.4
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/phoronix-test-suite/config
        target: /config
        read_only: false
```
