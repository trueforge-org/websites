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
name: protonmail-bridge
services:
  protonmail-bridge:
    cap_drop:
      - ALL
    container_name: protonmail-bridge
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      UMASK: "002"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/protonmail-bridge:3.27.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1025
        published: "1025"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1143
        published: "1143"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/protonmail-bridge/config
        target: /config
        read_only: false
```
