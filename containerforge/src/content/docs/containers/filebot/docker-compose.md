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
name: filebot
services:
  filebot:
    cap_drop:
      - ALL
    container_name: filebot
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      AMC_ACTION: test
      AMC_CONFLICT: auto
      AMC_INPUT_DIR: /watch
      AMC_INTERVAL: "1800"
      AMC_LANG: English
      AMC_OUTPUT_DIR: /output
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/filebot:5.3.0
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/filebot/config
        target: /config
        read_only: false
```
