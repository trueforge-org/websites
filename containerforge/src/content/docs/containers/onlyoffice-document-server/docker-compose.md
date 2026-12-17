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
name: onlyoffice-document-server
services:
  onlyoffice-document-server:
    cap_drop:
      - ALL
    container_name: onlyoffice-document-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ALLOW_PRIVATE_IP_ADDRESS: "false"
      DB_HOST: postgresql
      DB_NAME: onlyoffice
      DB_PORT: "5432"
      DB_PWD: onlyoffice
      DB_TYPE: postgres
      DB_USER: onlyoffice
      JWT_ENABLED: "true"
      JWT_SECRET: ""
      REDIS_SERVER_HOST: valkey
      REDIS_SERVER_PORT: "6379"
      TZ: Etc/UTC
      WOPI_ENABLED: "false"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/onlyoffice-document-server:10.0.0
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
        source: /mnt/tank/apps/onlyoffice-document-server/config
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
      POSTGRES_DB: onlyoffice-document-server
      POSTGRES_PASSWORD: 8b388cd781b8c6720d66cd6c66efa34cWORD
      POSTGRES_USER: onlyoffice-document-server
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
      VALKEY_PASSWORD: 6b1b3fd69b961fab6896528f5aade36aWORD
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
