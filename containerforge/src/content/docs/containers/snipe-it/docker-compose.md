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
name: snipe-it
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
      MARIADB_DATABASE: snipe-it
      MARIADB_PASSWORD: 5889a93f3abe9ed1e913165b206443e5WORD
      MARIADB_ROOT_PASSWORD: 10d6c0cbda5fa16ab51c1ccf9fad061dWORD
      MARIADB_USER: snipe-it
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
  snipe-it:
    cap_drop:
      - ALL
    container_name: snipe-it
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_KEY: ""
      APP_LOCALE: en
      APP_TIMEZONE: UTC
      APP_URL: ""
      DB_CONNECTION: mysql
      DB_DATABASE: snipe-it
      DB_HOST: mariadb
      DB_PASSWORD: 5889a93f3abe9ed1e913165b206443e5WORD
      DB_PORT: "3306"
      DB_USERNAME: snipe-it
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/snipe-it:8.8.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 80
        published: "80"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 443
        published: "443"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/snipe-it/config
        target: /config
        read_only: false
```
