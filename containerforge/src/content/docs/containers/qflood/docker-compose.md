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
name: qflood
services:
  qflood:
    cap_drop:
      - ALL
    container_name: qflood
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FLOOD_AUTH: ""
      QBT_PASS: ""
      QBT_USER: ""
      QBT_WEBUI_PORT: "8080"
      TZ: Etc/UTC
      UMASK: "002"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/qflood:5.3.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6881
        published: "6881"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6881
        published: "6881"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/qflood/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/qflood/data
        target: /data
        read_only: false
```
