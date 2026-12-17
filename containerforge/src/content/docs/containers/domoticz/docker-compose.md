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
name: domoticz
services:
  domoticz:
    cap_drop:
      - ALL
    container_name: domoticz
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATABASE_PATH: /config/domoticz.db
      EXTRA_CMD_ARG: ""
      LOG_PATH: ""
      SSL_PORT: "0"
      TZ: Etc/UTC
      WWW_PORT: "8080"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/domoticz:2026.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/domoticz/config
        target: /config
        read_only: false
```
