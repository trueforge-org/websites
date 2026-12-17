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
name: wireguard
services:
  wireguard:
    cap_drop:
      - ALL
    container_name: wireguard
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ALLOWEDIPS: 0.0.0.0/0
      INTERNAL_SUBNET: 10.13.13.0
      LOG_CONFS: "true"
      PEERDNS: auto
      PEERS: "1"
      PERSISTENTKEEPALIVE_PEERS: ""
      SERVERPORT: "51820"
      SERVERURL: auto
      TZ: Etc/UTC
      USE_COREDNS: "false"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/wireguard:1.0.20260223
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 51820
        published: "51820"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/wireguard/config
        target: /config
        read_only: false
```
