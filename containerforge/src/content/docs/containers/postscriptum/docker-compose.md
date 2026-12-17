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
name: postscriptum
services:
  postscriptum:
    cap_drop:
      - ALL
    container_name: postscriptum
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_PARAMS: Port=10027 QueryPort=10037 -log
      STEAM_APP_VALIDATE: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/postscriptum:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 10027
        published: "10027"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 10037
        published: "10037"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/postscriptum/config
        target: /config
        read_only: false
```
