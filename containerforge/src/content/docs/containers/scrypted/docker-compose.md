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
name: scrypted
services:
  scrypted:
    cap_drop:
      - ALL
    container_name: scrypted
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      NODE_OPTIONS: --dns-result-order=ipv4first
      SCRYPTED_INSECURE_PORT: "10611"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/scrypted:0.150.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 10611
        published: "10611"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/scrypted/config
        target: /config
        read_only: false
```
