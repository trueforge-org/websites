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
name: flexget
services:
  flexget:
    cap_drop:
      - ALL
    container_name: flexget
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FG_CONFIG_FILE: /config/config.yml
      FG_LOG_LEVEL: info
      FG_WEBUI_PASSWORD: cd207fd10517b86c5bc53ddb45e2d9dcWORD
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/flexget:3.22.23
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5050
        published: "5050"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/flexget/config
        target: /config
        read_only: false
```
