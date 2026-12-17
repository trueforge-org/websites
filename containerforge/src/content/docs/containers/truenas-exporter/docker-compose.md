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
name: truenas-exporter
services:
  truenas-exporter:
    cap_drop:
      - ALL
    container_name: truenas-exporter
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      EXPORTER_ARGS: ""
      GRAPHITE_MAPPING_CONFIG: /config/graphite_mapping.conf
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/truenas-exporter:0.17.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9108
        published: "9108"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9109
        published: "9109"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9109
        published: "9109"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/truenas-exporter/config
        target: /config
        read_only: false
```
