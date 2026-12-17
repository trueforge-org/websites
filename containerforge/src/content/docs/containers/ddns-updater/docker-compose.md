---
title: Docker-Compose
---

Every docker-container we build, can be easily loaded using a docker-compose file.

This is the same file our container tests use as their base, so the stack (including any dependencies such as a database) is known to start.
The `x-forgetool` block is only metadata for our tooling and is ignored by docker compose.
Optional dependencies and env-vars are commented out.

Please do check the application source for installation instructions and any env-vars and ports that are not managed/created by us.

Source: [{{ SOURCE }}]({{ SOURCE }})

## docker-compose.yaml

```yaml
name: ddns-updater
services:
  ddns-updater:
    cap_drop:
      - ALL
    container_name: ddns-updater
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CONFIG: ""
      CONFIG_FILEPATH: /config/config.json
      DATADIR: /config
      LISTENING_ADDRESS: :8000
      LOG_LEVEL: info
      PERIOD: 5m
      TZ: Etc/UTC
      UPDATE_COOLDOWN_PERIOD: 5m
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ddns-updater:2.10.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8000
        published: "8000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ddns-updater/config
        target: /config
        read_only: false
```
