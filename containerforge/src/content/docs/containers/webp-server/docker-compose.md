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
name: webp-server
services:
  webp-server:
    cap_drop:
      - ALL
    container_name: webp-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      LOG_VERBOSITY: "3"
      TZ: Etc/UTC
      WEBP_ALLOWED_TYPES: jpg,png,jpeg,gif,bmp,svg,heic,nef
      WEBP_CACHE_TTL: "259200"
      WEBP_CONVERT_TYPES: webp
      WEBP_ENABLE_EXTRA_PARAMS: "false"
      WEBP_EXHAUST_PATH: /tmp/exhaust
      WEBP_HOST: 0.0.0.0
      WEBP_IMG_PATH: /opt/pics
      WEBP_MAX_CACHE_SIZE: "0"
      WEBP_PORT: "3333"
      WEBP_QUALITY: "80"
      WEBP_STRIP_METADATA: "true"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/webp-server:0.16.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3333
        published: "3333"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/webp-server/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/webp-server/pics
        target: /opt/pics
        read_only: false
```
