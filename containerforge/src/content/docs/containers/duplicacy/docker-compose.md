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
name: duplicacy
services:
  duplicacy:
    cap_drop:
      - ALL
    container_name: duplicacy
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
    image: ghcr.io/trueforge-org/duplicacy:1.8.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3875
        published: "3875"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/duplicacy/cache
        target: /cache
        read_only: false
      - type: bind
        source: /mnt/tank/apps/duplicacy/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/duplicacy/logs
        target: /logs
        read_only: false
```
