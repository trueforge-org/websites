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
name: hetzner-ddns
services:
  hetzner-ddns:
    cap_drop:
      - ALL
    container_name: hetzner-ddns
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      API_TOKEN: ""
      CRON_EXPRESSION: '*/5 * * * *'
      RECORD_NAME: '@'
      RECORD_TYPE: A
      TTL: "86400"
      TZ: Etc/UTC
      ZONE_NAME: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/hetzner-ddns:511c9118d12c74f559a39cd0c5ced9ce9147bba2
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/hetzner-ddns/config
        target: /config
        read_only: false
```
