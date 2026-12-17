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
name: soft-serve
services:
  soft-serve:
    cap_drop:
      - ALL
    container_name: soft-serve
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SOFT_SERVE_DATA_PATH: /config/soft-serve
      SOFT_SERVE_DEFAULT_REPO: ""
      SOFT_SERVE_GIT_LISTEN_ADDR: :9418
      SOFT_SERVE_HTTP_LISTEN_ADDR: :23232
      SOFT_SERVE_INITIAL_ADMIN_KEYS: ""
      SOFT_SERVE_SSH_LISTEN_ADDR: :23231
      SOFT_SERVE_STATS_LISTEN_ADDR: :23233
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/soft-serve:0.12.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 23231
        published: "23231"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 23232
        published: "23232"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 23233
        published: "23233"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9418
        published: "9418"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/soft-serve/config
        target: /config
        read_only: false
```
