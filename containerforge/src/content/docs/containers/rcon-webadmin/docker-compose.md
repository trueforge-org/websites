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
name: rcon-webadmin
services:
  rcon-webadmin:
    cap_drop:
      - ALL
    container_name: rcon-webadmin
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      RWA_ADMIN: "FALSE"
      RWA_GAME: minecraft
      RWA_PASSWORD: ""
      RWA_RCON_HOST: 127.0.0.1
      RWA_RCON_PASSWORD: ""
      RWA_RCON_PORT: "25575"
      RWA_READ_ONLY_WIDGET_OPTIONS: "FALSE"
      RWA_RESTRICT_COMMANDS: ""
      RWA_RESTRICT_WIDGETS: ""
      RWA_SERVER_NAME: ""
      RWA_USERNAME: admin
      RWA_WEB_RCON: "FALSE"
      RWA_WEBSOCKET_URL: ""
      RWA_WEBSOCKET_URL_SSL: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/rcon-webadmin:0.14.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4326
        published: "4326"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4327
        published: "4327"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/rcon-webadmin/config
        target: /config
        read_only: false
```
