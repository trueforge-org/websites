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
name: handbrake
services:
  handbrake:
    cap_drop:
      - ALL
    container_name: handbrake
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      AUTOMATED_CONVERSION_CHECK_INTERVAL: "5"
      AUTOMATED_CONVERSION_FORMAT: mp4
      AUTOMATED_CONVERSION_OUTPUT_DIR: /output
      AUTOMATED_CONVERSION_PRESET: General/Very Fast 1080p30
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/handbrake:1.11.2
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/handbrake/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/handbrake/storage
        target: /storage
        read_only: false
      - type: bind
        source: /mnt/tank/apps/handbrake/output
        target: /output
        read_only: false
```
