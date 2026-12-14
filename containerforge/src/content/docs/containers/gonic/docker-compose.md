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
name: gonic
services:
  gonic:
    cap_drop:
      - ALL
    container_name: gonic
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GONIC_CACHE_PATH: /config/cache
      GONIC_DB_PATH: /config/gonic.db
      GONIC_LISTEN_ADDR: 0.0.0.0:4747
      GONIC_MUSIC_PATH: /music
      GONIC_PLAYLISTS_PATH: /config/playlists
      GONIC_PODCAST_PATH: /config/podcasts
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/gonic:0.23.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4747
        published: "4747"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/gonic/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/gonic/music
        target: /music
        read_only: false
```
