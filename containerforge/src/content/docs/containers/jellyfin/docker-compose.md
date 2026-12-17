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
name: jellyfin
services:
  jellyfin:
    cap_drop:
      - ALL
    container_name: jellyfin
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      JELLYFIN_PublishedServerUrl: ""
      NVIDIA_DRIVER_CAPABILITIES: compute,video,utility
      TZ: Etc/UTC
      UMASK: "002"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/jellyfin:12.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1900
        published: "1900"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7359
        published: "7359"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8096
        published: "8096"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8920
        published: "8920"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/jellyfin/config
        target: /config
        read_only: false
```
