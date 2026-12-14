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
name: sonsoftheforest
services:
  sonsoftheforest:
    cap_drop:
      - ALL
    container_name: sonsoftheforest
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_ID: "2465200"
      GAME_PARAMS: ""
      TZ: Etc/UTC
      VALIDATE: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/sonsoftheforest:unverified
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/sonsoftheforest/config
        target: /config
        read_only: false
  steamcmd:
    cap_drop:
      - ALL
    container_name: steamcmd
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/steamcmd:20180105-5build1
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/steamcmd/config
        target: /config
        read_only: false
```
