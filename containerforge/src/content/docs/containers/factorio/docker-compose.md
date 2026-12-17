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
name: factorio
services:
  factorio:
    cap_drop:
      - ALL
    container_name: factorio
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BIND: ""
      GENERATE_NEW_SAVE: "false"
      LOAD_LATEST_SAVE: "true"
      PORT: "34197"
      PRESET: ""
      RCON_PORT: "27015"
      SAVE_NAME: _autosave1
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/factorio:2.1.26
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 34197
        published: "34197"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/factorio/config
        target: /config
        read_only: false
```
