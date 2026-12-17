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
name: universal-media-server
services:
  universal-media-server:
    cap_drop:
      - ALL
    container_name: universal-media-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      UMASK: "002"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/universal-media-server:15.10.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9001
        published: "9001"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9002
        published: "9002"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5353
        published: "5353"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1900
        published: "1900"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/universal-media-server/config
        target: /config
        read_only: false
```
