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
name: post-recording
services:
  post-recording:
    cap_drop:
      - ALL
    container_name: post-recording
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CONVERSION_FORMAT: mp4
      DELETE_TS: "1"
      POST_PROCESS: comchap
      SOURCE_EXT: ts
      SOURCE_MIN_DURATION: "10"
      SOURCE_STABLE_TIME: "10"
      SUBTITLES: "0"
      TZ: Etc/UTC
      UMASK: "022"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/post-recording:0.83
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/post-recording/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/post-recording/watch
        target: /watch
        read_only: false
      - type: bind
        source: /mnt/tank/apps/post-recording/backup
        target: /backup
        read_only: false
```
