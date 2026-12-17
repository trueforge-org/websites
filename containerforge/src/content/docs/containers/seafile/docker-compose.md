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
name: seafile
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
      MARIADB_DATABASE: seafile
      MARIADB_PASSWORD: f7f31f3829cad31262e063389e6c4c35WORD
      MARIADB_ROOT_PASSWORD: 7f536fbb5a3337aea7cbaf1a5e197e4dWORD
      MARIADB_USER: seafile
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
  seafile:
    cap_drop:
      - ALL
    container_name: seafile
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CACHE_PROVIDER: redis
      INIT_SEAFILE_ADMIN_EMAIL: me@example.com
      INIT_SEAFILE_ADMIN_PASSWORD: ""
      JWT_PRIVATE_KEY: ""
      MEMCACHED_HOST: memcached
      MEMCACHED_PORT: "11211"
      REDIS_HOST: valkey
      REDIS_PASSWORD: ""
      REDIS_PORT: "6379"
      SEAFILE_MYSQL_DB_CCNET_DB_NAME: ccnet_db
      SEAFILE_MYSQL_DB_HOST: mariadb
      SEAFILE_a84181eaca15e0d8648a28df3e1824deWORD: ""
      SEAFILE_MYSQL_DB_PORT: "3306"
      SEAFILE_MYSQL_DB_SEAFILE_DB_NAME: seafile_db
      SEAFILE_MYSQL_DB_SEAHUB_DB_NAME: seahub_db
      SEAFILE_MYSQL_DB_USER: seafile
      SEAFILE_SERVER_HOSTNAME: localhost
      SEAFILE_SERVER_PROTOCOL: http
      TIME_ZONE: UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/seafile:14.0.12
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
        source: /mnt/tank/apps/seafile/config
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
      VALKEY_PASSWORD: c5fd6e9eb5ef6fdb5264b212be5bdf7bWORD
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
