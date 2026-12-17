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
name: plex-utills
services:
  plex-utills:
    cap_drop:
      - ALL
    container_name: plex-utills
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GUNICORN_THREADS: "4"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/plex-utills:23.02.02
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5000
        published: "5000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/plex-utills/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/plex-utills/films
        target: /films
        read_only: false
```
