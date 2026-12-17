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
name: gamevault-backend
services:
  gamevault-backend:
    cap_drop:
      - ALL
    container_name: gamevault-backend
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_DATABASE: gamevault
      DB_HOST: ""
      DB_PASSWORD: ""
      DB_PORT: "5432"
      DB_SYSTEM: POSTGRESQL
      DB_USERNAME: gamevault
      SERVER_PORT: "8080"
      TZ: Etc/UTC
      VOLUMES_FILES: /config/files
      VOLUMES_LOGS: /config/logs
      VOLUMES_MEDIA: /config/media
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/gamevault-backend:17.2.0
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
        source: /mnt/tank/apps/gamevault-backend/config
        target: /config
        read_only: false
  postgresql:
    cap_drop:
      - ALL
    container_name: postgresql
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      POSTGRES_DB: gamevault-backend
      POSTGRES_PASSWORD: cbceac69f448f669413bcb874c28d500WORD
      POSTGRES_USER: gamevault-backend
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/postgresql:18.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5432
        published: "5432"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/postgresql/config
        target: /config
        read_only: false
```
