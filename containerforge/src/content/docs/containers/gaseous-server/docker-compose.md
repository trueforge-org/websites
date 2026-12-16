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
name: gaseous-server
services:
  gaseous-server:
    cap_drop:
      - ALL
    container_name: gaseous-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ASPNETCORE_URLS: http://+:5198
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/gaseous-server:v1.7.14
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5198
        published: "5198"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/gaseous-server/config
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
      MARIADB_DATABASE: gaseous-server
      MARIADB_PASSWORD: 4717829d7989695881e72f31b4038640WORD
      MARIADB_ROOT_PASSWORD: 00dc2667c754dbbd5c6f8ed20e9b83cfWORD
      MARIADB_USER: gaseous-server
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
