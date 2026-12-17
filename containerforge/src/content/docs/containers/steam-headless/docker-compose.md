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
name: steam-headless
services:
  steam-headless:
    cap_drop:
      - ALL
    container_name: steam-headless
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DISPLAY_CDEPTH: "24"
      DISPLAY_SIZEH: "900"
      DISPLAY_SIZEW: "1600"
      ENABLE_STEAM: "true"
      STEAM_ARGS: -silent
      TZ: Etc/UTC
      WEBUI_PASS: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/steam-headless:1.0.3
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8083
        published: "8083"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/steam-headless/config
        target: /config
        read_only: false
```
