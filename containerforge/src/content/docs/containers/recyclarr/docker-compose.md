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
name: recyclarr
services:
  recyclarr:
    cap_drop:
      - ALL
    container_name: recyclarr
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CRON_SCHEDULE: '@daily'
      RECYCLARR_CONFIG_DIR: /config
      RECYCLARR_CREATE_CONFIG: "false"
      RECYCLARR_LOG_LEVEL: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/recyclarr:8.8.1
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/recyclarr/config
        target: /config
        read_only: false
```
