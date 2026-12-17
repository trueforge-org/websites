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
name: rdtclient
services:
  rdtclient:
    cap_drop:
      - ALL
    container_name: rdtclient
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      XDG_CONFIG_HOME: /config/xdg
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/rdtclient:2.0.144
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6500
        published: "6500"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/rdtclient/config
        target: /config
        read_only: false
```
