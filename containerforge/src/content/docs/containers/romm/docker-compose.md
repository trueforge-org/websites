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
name: romm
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
      POSTGRES_DB: romm
      POSTGRES_PASSWORD: 0bb5395c29e2c50853d8b65a69b3b604WORD
      POSTGRES_USER: romm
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
  romm:
    cap_drop:
      - ALL
    container_name: romm
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_HOST: ""
      DB_NAME: romm
      DB_PASSWD: 0bb5395c29e2c50853d8b65a69b3b604WORD
      DB_PORT: "5432"
      DB_USER: romm
      IGDB_CLIENT_ID: ""
      IGDB_CLIENT_SECRET: ""
      LOGLEVEL: INFO
      REDIS_HOST: ""
      REDIS_PASSWORD: ""
      REDIS_PORT: "6379"
      REDIS_USERNAME: default
      ROMM_AUTH_SECRET_KEY: ""
      ROMM_BASE_URL: ""
      ROMM_DB_DRIVER: postgresql
      ROMM_PORT: "10680"
      SCAN_WORKERS: "4"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/romm:5.5.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 10680
        published: "10680"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/romm/config
        target: /config
        read_only: false
  valkey:
    cap_drop:
      - ALL
    container_name: valkey
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      VALKEY_APPENDONLY: "yes"
      VALKEY_DATA_DIR: /config
      VALKEY_PASSWORD: 1faf98d9e565ff55d96ec54e4bc8e021WORD
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/valkey:9.0.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6379
        published: "6379"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/valkey/config
        target: /config
        read_only: false
```
