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
name: affine
services:
  affine:
    cap_drop:
      - ALL
    container_name: affine
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      NODE_ENV: production
      PORT: "3010"
      POSTGRES_DB: affine
      POSTGRES_HOST: postgresql
      POSTGRES_PASSWORD: b5721ada981c7207f9fb3bbb87872bf6WORD
      POSTGRES_PORT: "5432"
      POSTGRES_USER: affine
      REDIS_SERVER_HOST: valkey
      REDIS_SERVER_PORT: "6379"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/affine:0.27.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3010
        published: "3010"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/affine/config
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
      POSTGRES_DB: affine
      POSTGRES_PASSWORD: b856cea29cd5d32d5d2bfd3104f6ece1WORD
      POSTGRES_USER: affine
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
#   valkey:
#     cap_drop:
#       - ALL
#     container_name: valkey
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       TZ: Etc/UTC
#       VALKEY_APPENDONLY: "yes"
#       VALKEY_DATA_DIR: /config
#       VALKEY_PASSWORD: 645736827cfe55acfecd7d26d015e971WORD
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/valkey:9.0.4
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 6379
#         published: "6379"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/valkey/config
#         target: /config
```
