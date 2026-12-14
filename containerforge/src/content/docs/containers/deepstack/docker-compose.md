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
name: deepstack
services:
  deepstack:
    cap_drop:
      - ALL
    container_name: deepstack
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN-KEY: ""
      API-KEY: ""
      MODE: Medium
      TZ: Etc/UTC
      VISION-CUSTOM: "False"
      VISION-DETECTION: "False"
      VISION-ENHANCE: "False"
      VISION-FACE: "False"
      VISION-SCENE: "False"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/deepstack:2022.01.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5000
        published: "5000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/deepstack/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/deepstack/detection
        target: /modelstore/detection
        read_only: false
```
