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
name: s3backup
services:
  s3backup:
    cap_drop:
      - ALL
    container_name: s3backup
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ACCESS_KEY: ""
      INTERVAL_SECONDS: "3600"
      RUN_ONCE: "false"
      S3CMDPARAMS: ""
      S3PATH: ""
      SECRET_KEY: ""
      SOURCE_DIR: /data
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/s3backup:2.4.0
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/s3backup/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/s3backup/data
        target: /data
        read_only: false
```
