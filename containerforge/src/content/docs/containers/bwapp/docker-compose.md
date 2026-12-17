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
name: bwapp
services:
  bwapp:
    cap_drop:
      - ALL
    container_name: bwapp
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_HOST: mariadb
      DB_NAME: bwapp
      DB_PASS: f87557890ecd39d05da50d6aa3b296fdWORD
      DB_PORT: "3306"
      DB_USER: bwapp
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/bwapp:2.2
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
        source: /mnt/tank/apps/bwapp/config
        target: /config
        read_only: false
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
      MARIADB_DATABASE: bwapp
      MARIADB_PASSWORD: f87557890ecd39d05da50d6aa3b296fdWORD
      MARIADB_ROOT_PASSWORD: 43cef60fd451e4d2c4881beb7d5bd75eWORD
      MARIADB_USER: bwapp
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
```
