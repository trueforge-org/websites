---
title: Docker-Compose
---

:::warning

These settings are best-effort and will likely require additional work to implement

:::

Every docker-container we build, can be easily loaded using a docker-compose file.

Please note that any dependencies need to be manually connected (primarily their database names, usernames and passwords.
Any optional dependancies or env-vars are commented out.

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
      MARIADB_PASSWORD: 9fc13cf34e0cc386eaf0510049e5288aWORD
      MARIADB_ROOT_PASSWORD: 8ae1f84736a4c9d7f1e9d7e906c20ee9WORD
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
      SEAFILE_cc9d4b09a59b23d66b56d1f1b5c827bcWORD: ""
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
      VALKEY_PASSWORD: 3e859524fe993d9f85b502a8b4f69bc4WORD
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
