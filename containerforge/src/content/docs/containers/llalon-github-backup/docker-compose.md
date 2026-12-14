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
name: llalon-github-backup
services:
  llalon-github-backup:
    cap_drop:
      - ALL
    container_name: llalon-github-backup
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BACKUP_DIR: /config/backups
      BACKUP_INTERVAL_SECONDS: "0"
      GITHUB_OWNERS: ""
      GITHUB_TOKEN: ""
      GITHUB_TOKEN_FILE: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/llalon-github-backup:0.1.0
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/llalon-github-backup/config
        target: /config
        read_only: false
```
