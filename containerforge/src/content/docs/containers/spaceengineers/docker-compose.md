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
name: spaceengineers
services:
  spaceengineers:
    cap_drop:
      - ALL
    container_name: spaceengineers
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      INSTANCE_NAME: SpaceEngineers
      PUBLIC_IP: ""
      TZ: Etc/UTC
      WINEDEBUG: -all
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/spaceengineers:10.0~repack-12ubuntu1
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/spaceengineers/config
        target: /config
        read_only: false
```
