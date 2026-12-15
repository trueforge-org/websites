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
name: tubesync
services:
  tubesync:
    cap_drop:
      - ALL
    container_name: tubesync
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATABASE_CONNECTION: ""
      DJANGO_SECRET_KEY: ""
      LISTEN_PORT: "4848"
      TUBESYNC_HOSTS: '*'
      TUBESYNC_RESET_DOWNLOAD_DIR: "True"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/tubesync:0.19.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4848
        published: "4848"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/tubesync/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/tubesync/downloads
        target: /downloads
        read_only: false
```
