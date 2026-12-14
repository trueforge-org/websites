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
name: dayofdefeatsource
services:
  dayofdefeatsource:
    cap_drop:
      - ALL
    container_name: dayofdefeatsource
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_NAME: dod
      GAME_PARAMS: -secure +maxplayers 24 +map dod_kalt
      GAME_PORT: "27015"
      STEAM_APP_IDS: "232290"
      STEAM_APP_VALIDATE: "false"
      STEAM_PASSWORD: ""
      STEAM_USERNAME: anonymous
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dayofdefeatsource:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dayofdefeatsource/config
        target: /config
        read_only: false
```
