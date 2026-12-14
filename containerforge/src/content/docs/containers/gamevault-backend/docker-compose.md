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
name: gamevault-backend
services:
  gamevault-backend:
    cap_drop:
      - ALL
    container_name: gamevault-backend
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_DATABASE: gamevault
      DB_HOST: ""
      DB_PASSWORD: ""
      DB_PORT: "5432"
      DB_SYSTEM: POSTGRESQL
      DB_USERNAME: gamevault
      SERVER_PORT: "8080"
      TZ: Etc/UTC
      VOLUMES_FILES: /config/files
      VOLUMES_LOGS: /config/logs
      VOLUMES_MEDIA: /config/media
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/gamevault-backend:17.2.0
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
        source: /mnt/tank/apps/gamevault-backend/config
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
      POSTGRES_DB: gamevault-backend
      POSTGRES_PASSWORD: 607364f48c3354876df905caddd45b72WORD
      POSTGRES_USER: gamevault-backend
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
```
