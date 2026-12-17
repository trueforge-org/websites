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
name: mordhau
services:
  mordhau:
    cap_drop:
      - ALL
    container_name: mordhau
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BEACON_PORT: "15000"
      GAME_PORT: "7777"
      QUERY_PORT: "27015"
      STEAM_APP_IDS: "629800"
      STEAM_APP_VALIDATE: "false"
      STEAM_INSTALL_DIR: /config/serverfiles
      STEAM_PASSWORD: ""
      STEAM_USERNAME: anonymous
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mordhau:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7777
        published: "7777"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 15000
        published: "15000"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mordhau/config
        target: /config
        read_only: false
```
