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
name: modsecurity-crs
services:
  modsecurity-crs:
    cap_drop:
      - ALL
    container_name: modsecurity-crs
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ANOMALY_INBOUND: "5"
      ANOMALY_OUTBOUND: "4"
      BACKEND: http://localhost:80
      BLOCKING_PARANOIA: "1"
      MODSEC_RULE_ENGINE: "on"
      PARANOIA: "1"
      PORT: "8080"
      SERVER_NAME: localhost
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/modsecurity-crs:4.31.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/modsecurity-crs/config
        target: /config
        read_only: false
```
