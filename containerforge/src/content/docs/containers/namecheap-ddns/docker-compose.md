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
name: namecheap-ddns
services:
  namecheap-ddns:
    cap_drop:
      - ALL
    container_name: namecheap-ddns
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_DOMAIN: ""
      APP_HOST: ""
      APP_LOG_LEVEL: INFO
      APP_PASSWORD: ""
      APP_UPDATE_TIME: "60"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/namecheap-ddns:421a554e5267e6405850f0fe302ff95600dc8539
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/namecheap-ddns/config
        target: /config
        read_only: false
```
