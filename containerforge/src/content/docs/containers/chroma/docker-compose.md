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
name: chroma
services:
  chroma:
    cap_drop:
      - ALL
    container_name: chroma
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CHROMA_HOST_ADDR: 0.0.0.0
      CHROMA_HOST_PORT: "8000"
      CHROMA_TIMEOUT_KEEP_ALIVE: "30"
      CHROMA_WORKERS: "1"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/chroma:1.5.9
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
        source: /mnt/tank/apps/chroma/config
        target: /config
        read_only: false
```
