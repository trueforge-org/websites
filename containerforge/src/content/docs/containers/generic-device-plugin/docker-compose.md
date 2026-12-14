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
name: generic-device-plugin
services:
  generic-device-plugin:
    cap_drop:
      - ALL
    container_name: generic-device-plugin
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DOMAIN: truecharts.org
      LISTEN: 0.0.0.0:8080
      LOG_LEVEL: info
      PLUGIN_DIR: /tmp/device-plugins
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/generic-device-plugin:0.2.0
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/generic-device-plugin/config
        target: /config
        read_only: false
```
