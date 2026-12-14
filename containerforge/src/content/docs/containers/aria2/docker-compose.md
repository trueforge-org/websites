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
name: aria2
services:
  aria2:
    cap_drop:
      - ALL
    container_name: aria2
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      LISTEN_PORT: "6888"
      RPC_PORT: "6800"
      RPC_SECRET: ""
      TZ: Etc/UTC
      UMASK: "022"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/aria2:1.37.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6800
        published: "6800"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/aria2/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/aria2/downloads
        target: /downloads
        read_only: false
```
