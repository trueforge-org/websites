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
name: outline
services:
  outline:
    cap_drop:
      - ALL
    container_name: outline
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATABASE_URL: postgres://outline:0d4aed335fd7077528e14fde7cb1d7c3WORD@postgresql:5432/outline
      DEFAULT_LANGUAGE: en_US
      FILE_STORAGE: local
      FILE_STORAGE_LOCAL_ROOT_DIR: /config/data
      FORCE_HTTPS: "false"
      OIDC_AUTH_URI: ""
      OIDC_CLIENT_ID: ""
      OIDC_CLIENT_SECRET: ""
      OIDC_TOKEN_URI: ""
      OIDC_USERINFO_URI: ""
      PGSSLMODE: ""
      PORT: "3000"
      REDIS_URL: redis://:8c1cf6341819c4f081c41745bf81da20WORD@valkey:6379
      SECRET_KEY: ""
      SMTP_FROM_EMAIL: ""
      SMTP_PASSWORD: ""
      SMTP_SERVICE: ""
      SMTP_USERNAME: ""
      TZ: Etc/UTC
      URL: http://localhost:3000
      UTILS_SECRET: ""
      WEB_CONCURRENCY: "1"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/outline:1.13.0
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
        source: /mnt/tank/apps/outline/config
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
      POSTGRES_DB: outline
      POSTGRES_PASSWORD: 0d4aed335fd7077528e14fde7cb1d7c3WORD
      POSTGRES_USER: outline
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
      VALKEY_PASSWORD: 8c1cf6341819c4f081c41745bf81da20WORD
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
