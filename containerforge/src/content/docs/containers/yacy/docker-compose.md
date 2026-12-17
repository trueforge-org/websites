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
name: yacy
services:
  yacy:
    cap_drop:
      - ALL
    container_name: yacy
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/yacy:1.942_202608150808_f9c4b9700
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8090
        published: "8090"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8443
        published: "8443"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/yacy/config
        target: /config
        read_only: false
```
