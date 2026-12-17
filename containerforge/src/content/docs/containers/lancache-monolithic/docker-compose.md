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
name: lancache-monolithic
services:
  lancache-monolithic:
    cap_drop:
      - ALL
    container_name: lancache-monolithic
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CACHE_DISK_SIZE: 1000g
      CACHE_INDEX_SIZE: 500m
      CACHE_MAX_AGE: 3560d
      NGINX_WORKER_PROCESSES: auto
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/lancache-monolithic:3f43cc7
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 80
        published: "80"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/lancache-monolithic/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/lancache-monolithic/cache
        target: /data/cache
        read_only: false
      - type: bind
        source: /mnt/tank/apps/lancache-monolithic/logs
        target: /data/logs
        read_only: false
```
