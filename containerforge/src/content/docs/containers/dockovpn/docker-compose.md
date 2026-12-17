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
name: dockovpn
services:
  dockovpn:
    cap_drop:
      - ALL
    container_name: dockovpn
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CRL_DAYS: "3650"
      HOST_ADDR: ""
      HOST_TUN_PORT: "1194"
      NET_ADAPTER: eth0
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dockovpn:1.14.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1194
        published: "1194"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dockovpn/config
        target: /config
        read_only: false
```
