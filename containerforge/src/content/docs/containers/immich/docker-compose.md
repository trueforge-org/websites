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
name: immich
services:
  immich:
    cap_drop:
      - ALL
    container_name: immich
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_DATABASE_NAME: immich
      DB_PASSWORD: PLACEHOLDER-set-a-real-db-password
      DB_USERNAME: immich
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/immich:3.4.3
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2283
        published: "2283"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/immich/config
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
      POSTGRES_DB: immich
      POSTGRES_PASSWORD: 1c2eda60760710b00adb670a495a3386WORD
      POSTGRES_USER: immich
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
      VALKEY_PASSWORD: b9cff17a058572db19612805ee87e9f0WORD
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
