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
name: dropbox-by-otherguy
services:
  dropbox-by-otherguy:
    cap_drop:
      - ALL
    container_name: dropbox-by-otherguy
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DROPBOX_SKIP_UPDATE: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dropbox-by-otherguy:2026-11-23
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 17500
        published: "17500"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dropbox-by-otherguy/config
        target: /config
        read_only: false
```
