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
name: rustdesk
services:
  rustdesk:
    cap_drop:
      - ALL
    container_name: rustdesk
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ENCRYPTED_ONLY: "0"
      RELAY: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/rustdesk:1.1.16
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 21115
        published: "21115"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 21116
        published: "21116"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 21116
        published: "21116"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 21117
        published: "21117"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 21118
        published: "21118"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 21119
        published: "21119"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/rustdesk/config
        target: /config
        read_only: false
```
