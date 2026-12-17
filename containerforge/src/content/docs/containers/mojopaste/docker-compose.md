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
name: mojopaste
services:
  mojopaste:
    cap_drop:
      - ALL
    container_name: mojopaste
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MOJO_MODE: production
      PASTE_DIR: /config/data
      PASTE_ENABLE_CHARTS: "1"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mojopaste:1.05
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
        source: /mnt/tank/apps/mojopaste/config
        target: /config
        read_only: false
```
