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
name: pixark
services:
  pixark:
    cap_drop:
      - ALL
    container_name: pixark
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_PARAMS: ?MaxPlayers=10
      GAME_PARAMS_EXTRA: -QueryPort=27016 -Port=27015 -CubePort=27018 -NoBattlEye -nosteamclient -game -server -log
      MAP: CubeWorld_Light
      SERVER_NAME: PIXARKDocker
      VALIDATE: "false"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/pixark:UNVERIFIED
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27016
        published: "27016"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27018
        published: "27018"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/pixark/config
        target: /config
        read_only: false
```
