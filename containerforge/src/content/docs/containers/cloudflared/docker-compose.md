---
title: Docker-Compose
---

:::warning

These settings are best-effort and will likely require additional work to implement

:::

Every docker-container we build, can be easily loaded using a docker-compose file.

Please note that any dependencies need to be manually connected (primarily their database names, usernames and passwords.
Any optional dependancies or env-vars are commented out.

Please do check the application source for installation instructions and any env-vars and ports that are not managed/created by us.

Source: [{{ SOURCE }}]({{ SOURCE }})

## docker-compose.yaml

```yaml
name: cloudflared
services:
  cloudflared:
    cap_drop:
      - ALL
    container_name: cloudflared
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TUNNEL_EDGE_IP_VERSION: ""
      TUNNEL_LOGLEVEL: info
      TUNNEL_METRICS: 0.0.0.0:20241
      TUNNEL_TOKEN: ""
      TUNNEL_TOKEN_FILE: ""
      TUNNEL_TRANSPORT_PROTOCOL: auto
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/cloudflared:2026.11.2
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/cloudflared/config
        target: /config
        read_only: false
```
