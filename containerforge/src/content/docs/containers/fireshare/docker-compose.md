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
name: fireshare
services:
  fireshare:
    cap_drop:
      - ALL
    container_name: fireshare
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_PASSWORD: admin
      ADMIN_USERNAME: admin
      DOMAIN: ""
      ENABLE_TRANSCODING: "false"
      FIRESHARE_PORT: "8080"
      FS_LOGLEVEL: INFO
      GUNICORN_THREADS: "8"
      IMAGE_DIRECTORY: /config/images
      MINUTES_BETWEEN_VIDEO_SCANS: "5"
      SECRET_KEY: ""
      SECURE_COOKIES: "false"
      TZ: Etc/UTC
      VIDEO_DIRECTORY: /config/videos
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/fireshare:1.9.4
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
        source: /mnt/tank/apps/fireshare/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/fireshare/videos
        target: /videos
        read_only: false
      - type: bind
        source: /mnt/tank/apps/fireshare/images
        target: /images
        read_only: false
```
