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
name: appdaemon
services:
  appdaemon:
    cap_drop:
      - ALL
    container_name: appdaemon
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DASH_URL: ""
      ELEVATION: ""
      HA_CERT_VERIFY: ""
      HA_URL: ""
      LATITUDE: ""
      LONGITUDE: ""
      TIMEZONE: ""
      TOKEN: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/appdaemon:4.5.16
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
        source: /mnt/tank/apps/appdaemon/config
        target: /config
        read_only: false
#   home-assistant:
#     cap_drop:
#       - ALL
#     container_name: home-assistant
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       TZ: Etc/UTC
#       WHEELS_LINKS: https://wheels.home-assistant.io/musllinux/
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/home-assistant:2026.12.2
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 8123
#         published: "8123"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/home-assistant/config
#         target: /config
```
