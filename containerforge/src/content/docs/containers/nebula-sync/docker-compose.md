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
name: nebula-sync
services:
  nebula-sync:
    cap_drop:
      - ALL
    container_name: nebula-sync
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CRON: ""
      FULL_SYNC: "true"
      PRIMARY: ""
      PRIMARY_FILE: ""
      REPLICAS: ""
      REPLICAS_FILE: ""
      RUN_GRAVITY: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/nebula-sync:0.11.3
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/nebula-sync/config
        target: /config
        read_only: false
```
