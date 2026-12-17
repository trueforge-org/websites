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
name: metube
services:
  metube:
    cap_drop:
      - ALL
    container_name: metube
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      AUDIO_DOWNLOAD_DIR: /config/downloads
      DOWNLOAD_DIR: /config/downloads
      OUTPUT_TEMPLATE: '%(title)s.%(ext)s'
      PORT: "8081"
      STATE_DIR: /config/state
      TEMP_DIR: /tmp/metube
      TZ: Etc/UTC
      URL_PREFIX: /
      YTDL_OPTIONS: '{}'
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/metube:2026.12.14
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8081
        published: "8081"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/metube/config
        target: /config
        read_only: false
```
