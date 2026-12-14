---
title: Docker-Compose
---

:::warning

These settings are best-effort and will likely require additional work to implement

:::

Every docker-container we build, can be easily loaded using a docker-compose file.

Please note that any dependencies need to be manually connected (primarily their database names, usernames and passwords.
Any optional dependancies or env-vars are commented out.

Please do check the application source for installation instructions and any env-vars and ports that are not managed/created by us.

Source: [{{ SOURCE }}]({{ SOURCE }})

## docker-compose.yaml

```yaml
name: radarrsync
services:
  radarrsync:
    cap_drop:
      - ALL
    container_name: radarrsync
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DELAY: "900"
      PROFILE_ID: ""
      RADARR_KEY: ""
      RADARR_URL: ""
      RADARR4K_KEY: ""
      RADARR4K_URL: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/radarrsync:7546e59b7c6ca50f42460e919ebd86eb254a2c57
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/radarrsync/config
        target: /config
        read_only: false
```
