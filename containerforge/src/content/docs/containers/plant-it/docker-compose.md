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
name: plant-it
services:
  mariadb:
    cap_drop:
      - ALL
    container_name: mariadb
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MARIADB_DATABASE: plant-it
      MARIADB_PASSWORD: 96a4ecd852ca4e4e6063f8c23f0ef8c2WORD
      MARIADB_ROOT_PASSWORD: 07133214d6f1cc875e3ddbb4657f9d04WORD
      MARIADB_USER: plant-it
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mariadb:11.8.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3306
        published: "3306"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mariadb/config
        target: /config
        read_only: false
  plant-it:
    cap_drop:
      - ALL
    container_name: plant-it
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CACHE_HOST: valkey
      CACHE_PORT: "6379"
      JWT_SECRET: placeholder-change-me-jwt-secret
      MYSQL_DATABASE: plantit
      MYSQL_HOST: mariadb
      MYSQL_PORT: "3306"
      MYSQL_PSW: placeholder-change-me
      MYSQL_USERNAME: plantit
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/plant-it:0.10.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/plant-it/config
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
      VALKEY_PASSWORD: 24792757fb9ac576f79cfff8dda50737WORD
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
