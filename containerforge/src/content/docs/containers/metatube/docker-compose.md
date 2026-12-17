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
name: metatube
services:
  metatube:
    cap_drop:
      - ALL
    container_name: metatube
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATABASE_URL: sqlite:////config/app.db
      DEBUG: "False"
      DOWNLOADS: /downloads
      FFMPEG: /usr/bin
      HOST: 0.0.0.0
      INIT_DB: "True"
      LOG: "False"
      LOG_LEVEL: "10"
      PORT: "5000"
      URL_SUBPATH: /
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/metatube:879a385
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
        source: /mnt/tank/apps/metatube/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/metatube/downloads
        target: /downloads
        read_only: false
```
