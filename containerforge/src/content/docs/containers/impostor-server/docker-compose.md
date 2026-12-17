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
name: impostor-server
services:
  impostor-server:
    cap_drop:
      - ALL
    container_name: impostor-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      IMPOSTOR_AntiCheat__Enabled: "true"
      IMPOSTOR_Server__ListenIp: 0.0.0.0
      IMPOSTOR_Server__ListenPort: "22023"
      IMPOSTOR_Server__PublicIp: 127.0.0.1
      IMPOSTOR_Server__PublicPort: "22023"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/impostor-server:1.10.10
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 22023
        published: "22023"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 22023
        published: "22023"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/impostor-server/config
        target: /config
        read_only: false
```
