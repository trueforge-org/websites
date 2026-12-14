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
name: muse
services:
  muse:
    cap_drop:
      - ALL
    container_name: muse
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CACHE_LIMIT: 2GB
      DISCORD_TOKEN: ""
      SPOTIFY_CLIENT_ID: ""
      SPOTIFY_CLIENT_SECRET: ""
      TZ: Etc/UTC
      YOUTUBE_API_KEY: ""
      YT_DLP_AUTO_UPDATE: "false"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/muse:v2.12.2
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/muse/config
        target: /config
        read_only: false
```
