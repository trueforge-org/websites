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
name: plex-auto-languages
services:
  plex-auto-languages:
    cap_drop:
      - ALL
    container_name: plex-auto-languages
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DEBUG: "false"
      IGNORE_TAGS: PAL_IGNORE
      NOTIFICATIONS_ENABLE: "false"
      PLEX_TOKEN: ""
      PLEX_TOKEN_FILE: /run/secrets/plex_token
      PLEX_URL: ""
      REFRESH_LIBRARY_ON_SCAN: "true"
      SCHEDULER_ENABLE: "true"
      SCHEDULER_SCHEDULE_TIME: "02:00"
      TRIGGER_ON_ACTIVITY: "false"
      TRIGGER_ON_PLAY: "true"
      TRIGGER_ON_SCAN: "true"
      TZ: Etc/UTC
      UPDATE_LEVEL: show
      UPDATE_STRATEGY: next
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/plex-auto-languages:1.2.3
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9880
        published: "9880"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/plex-auto-languages/config
        target: /config
        read_only: false
```
