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
name: observium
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
      MARIADB_DATABASE: observium
      MARIADB_PASSWORD: 77f58bd38bb533cbef4fb2805a4d8bc9WORD
      MARIADB_ROOT_PASSWORD: 51e8ec6083c469cd4a679acd485bd303WORD
      MARIADB_USER: observium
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
  observium:
    cap_drop:
      - ALL
    container_name: observium
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      OBSERVIUM_ADMIN_PASS: admin
      OBSERVIUM_ADMIN_USER: admin
      OBSERVIUM_db_host: mariadb
      OBSERVIUM_db_name: observium
      OBSERVIUM_db_pass: observiumpwd
      OBSERVIUM_db_user: observium
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/observium:26.1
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
        source: /mnt/tank/apps/observium/config
        target: /config
        read_only: false
```
