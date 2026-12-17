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
name: fotosho
services:
  fotosho:
    cap_drop:
      - ALL
    container_name: fotosho
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      LOG_LEVEL: INFO
      NODE_ENV: production
      PHOTO_PATH: /config/photos
      PORT: "8080"
      THUMBNAIL_PATH: /config/thumbnails
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/fotosho:3ae906a24d1417a491e3734f6077ccb37788b746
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
        source: /mnt/tank/apps/fotosho/config
        target: /config
        read_only: false
```
