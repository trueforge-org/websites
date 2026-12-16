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
name: dispatcharr
services:
  dispatcharr:
    cap_drop:
      - ALL
    container_name: dispatcharr
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CELERY_MAX_WORKERS: "6"
      CELERY_MIN_WORKERS: "1"
      DISPATCHARR_LOG_LEVEL: info
      DISPATCHARR_PORT: "9191"
      DISPATCHARR_SETUP_ALLOWED_IP: ""
      DISPATCHARR_TIME_ZONE: Etc/UTC
      DISPATCHARR_TRUSTED_PROXIES: ""
      POSTGRES_DB: dispatcharr
      POSTGRES_HOST: postgresql
      POSTGRES_PASSWORD: secret
      POSTGRES_PORT: "5432"
      POSTGRES_USER: dispatch
      REDIS_HOST: valkey
      REDIS_PASSWORD: ""
      REDIS_PORT: "6379"
      TZ: Etc/UTC
      UWSGI_WORKERS: "4"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dispatcharr:v0.34.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9191
        published: "9191"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dispatcharr/config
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
      POSTGRES_DB: dispatcharr
      POSTGRES_PASSWORD: b69d5901e341b7b4a1172488d559ae97WORD
      POSTGRES_USER: dispatcharr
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
      VALKEY_PASSWORD: 1cbba78a1a39b54c54e55a8063e44a9aWORD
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
