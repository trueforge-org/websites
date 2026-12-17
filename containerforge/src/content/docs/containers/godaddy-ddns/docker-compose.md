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
name: godaddy-ddns
services:
  godaddy-ddns:
    cap_drop:
      - ALL
    container_name: godaddy-ddns
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GET_IP_WAIT_SEC: "10"
      GODADDY_A_NAMES: '@'
      GODADDY_API_KEY: ""
      GODADDY_API_SECRET: ""
      GODADDY_DOMAINS: ""
      TZ: Etc/UTC
      UPDATE_INTERVAL_SEC: "900"
      UPDATER_CONFIG_FILE: /config/config.json
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/godaddy-ddns:ab3b048
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/godaddy-ddns/config
        target: /config
        read_only: false
```
