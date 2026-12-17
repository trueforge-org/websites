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
name: game-server-watcher
services:
  game-server-watcher:
    cap_drop:
      - ALL
    container_name: game-server-watcher
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATA_PATH: /config/data/
      DBG: "0"
      DISCORD_BOT_TOKEN: ""
      HOST: 0.0.0.0
      PORT: "8080"
      REFRESH_TIME_MINUTES: "2"
      SECRET: secret
      SLACK_APP_TOKEN: ""
      SLACK_BOT_TOKEN: ""
      STEAM_WEB_API_KEY: ""
      TELEGRAM_BOT_TOKEN: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/game-server-watcher:3.1.27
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
        source: /mnt/tank/apps/game-server-watcher/config
        target: /config
        read_only: false
```
