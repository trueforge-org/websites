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
name: spotweb
services:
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
      POSTGRES_DB: spotweb
      POSTGRES_PASSWORD: 6c3610485f6ec29b5833a3cd33ede322WORD
      POSTGRES_USER: spotweb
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
  spotweb:
    cap_drop:
      - ALL
    container_name: spotweb
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_ENGINE: pdo_pgsql
      DB_HOST: ""
      DB_NAME: spotweb
      DB_PASS: ""
      DB_PORT: "5432"
      DB_USER: spotweb
      SPOTWEB_RETRIEVE_INTERVAL: "3600"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/spotweb:1.6.1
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
        source: /mnt/tank/apps/spotweb/config
        target: /config
        read_only: false
```
