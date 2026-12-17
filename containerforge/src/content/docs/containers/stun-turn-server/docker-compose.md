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
name: stun-turn-server
services:
  stun-turn-server:
    cap_drop:
      - ALL
    container_name: stun-turn-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TURN_EXTERNAL_IP: ""
      TURN_LISTEN_IP: 0.0.0.0
      TURN_PORT: "3478"
      TURN_REALM: example.com
      TURN_STATIC_AUTH_SECRET: ""
      TURN_TLS_PORT: "5349"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/stun-turn-server:4.6.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3478
        published: "3478"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3478
        published: "3478"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5349
        published: "5349"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/stun-turn-server/config
        target: /config
        read_only: false
```
