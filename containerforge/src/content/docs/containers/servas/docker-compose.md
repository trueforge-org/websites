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
name: servas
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
      MARIADB_DATABASE: servas
      MARIADB_PASSWORD: 9fddeee6bf6cefda7613c9263cccd8a7WORD
      MARIADB_ROOT_PASSWORD: 570522e96730e2ca2d62e527c9f2ba9bWORD
      MARIADB_USER: servas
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
  servas:
    cap_drop:
      - ALL
    container_name: servas
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_DEBUG: "false"
      APP_ENV: production
      APP_KEY: ""
      APP_URL: http://localhost:8080
      DB_CONNECTION: sqlite
      DB_DATABASE: /config/database/sqlite/database.sqlite
      DB_HOST: ""
      DB_PASSWORD: ""
      DB_PORT: ""
      DB_USERNAME: ""
      SERVAS_ENABLE_REGISTRATION: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/servas:1.2.0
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
        source: /mnt/tank/apps/servas/config
        target: /config
        read_only: false
```
