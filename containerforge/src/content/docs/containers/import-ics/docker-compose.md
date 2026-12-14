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
name: import-ics
services:
  import-ics:
    cap_drop:
      - ALL
    container_name: import-ics
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CRONTAB_SCHEDULE: 0 0 * * *
      ICS_PASSWORD: ""
      ICS_URL: ""
      ICS_USERNAME: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/import-ics:ec04d6c113aa9014f2127639db9801a1fb4f9d3b
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/import-ics/config
        target: /config
        read_only: false
```
