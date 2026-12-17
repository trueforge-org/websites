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
name: wdosg
services:
  wdosg:
    cap_drop:
      - ALL
    container_name: wdosg
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_PATH: /config/database
      EMAIL_PASS: ""
      EMAIL_PASS_FILE: ""
      EMAIL_SERVICE: ""
      EMAIL_USER: ""
      GAMES_LIBRARY: /config/wdosglibrary
      LOG_LEVEL: info
      PORT: "3001"
      SERVER_FRIENDLY_URL: ""
      TOKEN_SECRET: ""
      TOKEN_SECRET_FILE: ""
      TWITCH_CLIENT_ID: DISABLED
      TWITCH_CLIENT_ID_FILE: ""
      TWITCH_CLIENT_SECRET: DISABLED
      TWITCH_CLIENT_SECRET_FILE: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/wdosg:1.3.9
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3001
        published: "3001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/wdosg/config
        target: /config
        read_only: false
```
