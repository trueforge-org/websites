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
name: tracks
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
      MARIADB_DATABASE: tracks
      MARIADB_PASSWORD: 0af4ed5bf6b3de1f5cff99f95fe9a2d3WORD
      MARIADB_ROOT_PASSWORD: 17f47c48498ad05ab125a791aa7144d9WORD
      MARIADB_USER: tracks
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
  tracks:
    cap_drop:
      - ALL
    container_name: tracks
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATABASE_ENCODING: utf8
      DATABASE_HOST: mariadb
      DATABASE_NAME: tracks
      DATABASE_PASSWORD: ""
      DATABASE_PORT: "3306"
      DATABASE_TYPE: mysql2
      DATABASE_USERNAME: tracks
      SECRET_KEY_BASE: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/tracks:2.7.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/tracks/config
        target: /config
        read_only: false
```
