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
name: wyoming-openwakeword
services:
  wyoming-openwakeword:
    cap_drop:
      - ALL
    container_name: wyoming-openwakeword
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      OWW_CUSTOM_MODEL_DIR: /config/custom
      OWW_DEBUG: ""
      OWW_REFRACTORY_SECONDS: "2"
      OWW_THRESHOLD: "0.5"
      OWW_TRIGGER_LEVEL: "1"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/wyoming-openwakeword:2.1.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 10400
        published: "10400"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/wyoming-openwakeword/config
        target: /config
        read_only: false
```
