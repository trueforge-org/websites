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
name: lancache-dns
services:
  lancache-dns:
    cap_drop:
      - ALL
    container_name: lancache-dns
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ENABLE_DNSSEC_VALIDATION: "false"
      TZ: Etc/UTC
      UPSTREAM_DNS: 8.8.8.8
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/lancache-dns:6b4b60e
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 53
        published: "53"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 53
        published: "53"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/lancache-dns/config
        target: /config
        read_only: false
```
