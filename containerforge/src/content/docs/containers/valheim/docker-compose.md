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
name: valheim
services:
  valheim:
    cap_drop:
      - ALL
    container_name: valheim
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SERVER_NAME: My Server
      SERVER_PASS: ""
      SERVER_PORT: "2456"
      SERVER_PUBLIC: "true"
      TZ: Etc/UTC
      WORLD_NAME: Dedicated
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/valheim:1.4.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2456
        published: "2456"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2457
        published: "2457"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/valheim/config
        target: /config
        read_only: false
```
