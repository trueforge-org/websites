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
name: minecraft-bedrock
services:
  minecraft-bedrock:
    cap_drop:
      - ALL
    container_name: minecraft-bedrock
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ENABLE_BDS_V6BIND_FIX: "false"
      EULA: ""
      LEVEL_NAME: Bedrock level
      SERVER_NAME: Bedrock Dedicated Server
      SERVER_PORT: "19132"
      SERVER_PORT_V6: "19133"
      TRANSPORT: raknet
      TZ: Etc/UTC
      VERSION: LATEST
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/minecraft-bedrock:2026.12.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 19132
        published: "19132"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 19133
        published: "19133"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/minecraft-bedrock/config
        target: /config
        read_only: false
```
