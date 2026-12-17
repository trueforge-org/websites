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
name: static-web-server
services:
  static-web-server:
    cap_drop:
      - ALL
    container_name: static-web-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SERVER_HOST: 0.0.0.0
      SERVER_LOG_LEVEL: error
      SERVER_PORT: "8080"
      SERVER_ROOT: /config/public
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/static-web-server:2.44.4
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
        source: /mnt/tank/apps/static-web-server/config
        target: /config
        read_only: false
```
