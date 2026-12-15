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
name: gravity
services:
  gravity:
    cap_drop:
      - ALL
    container_name: gravity
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      INSTANCE_LISTEN: 0.0.0.0
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/gravity:v0.34.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8008
        published: "8008"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/gravity/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/gravity/data
        target: /data
        read_only: false
```
