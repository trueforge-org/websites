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
name: uptimerobot-prometheus
services:
  uptimerobot-prometheus:
    cap_drop:
      - ALL
    container_name: uptimerobot-prometheus
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      UPTIMEROBOT_API_KEY: ""
      UPTIMEROBOT_API_URL: https://api.uptimerobot.com/v3
      UPTIMEROBOT_CACHE_TTL: "60"
      UPTIMEROBOT_RESPONSE_TIME_WINDOW: "3600"
      UPTIMEROBOT_RESPONSE_TIMES: "false"
      UPTIMEROBOT_SERVER_NAME: 0.0.0.0
      UPTIMEROBOT_SERVER_PORT: "9705"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/uptimerobot-prometheus:20261115
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9705
        published: "9705"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/uptimerobot-prometheus/config
        target: /config
        read_only: false
```
