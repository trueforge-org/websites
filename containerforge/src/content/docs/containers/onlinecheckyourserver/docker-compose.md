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
name: onlinecheckyourserver
services:
  onlinecheckyourserver:
    cap_drop:
      - ALL
    container_name: onlinecheckyourserver
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      HOST: google.com
      PING_INTERVAL: "300"
      PING_RETRY: "3600"
      PING_TIMEOUT: "10"
      PUSHOVER_APP_TOKEN: ""
      PUSHOVER_MESSAGE: google.com is offline!
      PUSHOVER_PRIORITY: "0"
      PUSHOVER_TITLE: Online Check
      PUSHOVER_USER_TOKEN: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/onlinecheckyourserver:318fcf88d83106b4d70bd731e7bac03a4b66795c
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/onlinecheckyourserver/config
        target: /config
        read_only: false
```
