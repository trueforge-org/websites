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
name: explainshell
services:
  explainshell:
    cap_drop:
      - ALL
    container_name: explainshell
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_PATH: /app/explainshell.db
      DEBUG: "false"
      GUNICORN_THREADS: "4"
      GUNICORN_WORKERS: "2"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/explainshell:827ebe38da9822a10e89946551e377330a9de35e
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
        source: /mnt/tank/apps/explainshell/config
        target: /config
        read_only: false
```
