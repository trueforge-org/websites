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
name: vikunja
services:
  vikunja:
    cap_drop:
      - ALL
    container_name: vikunja
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      VIKUNJA_DATABASE_DATABASE: ""
      VIKUNJA_DATABASE_HOST: ""
      VIKUNJA_DATABASE_PASSWORD: ""
      VIKUNJA_DATABASE_PATH: /config/vikunja.db
      VIKUNJA_DATABASE_TYPE: sqlite
      VIKUNJA_DATABASE_USER: ""
      VIKUNJA_FILES_BASEPATH: /config/files
      VIKUNJA_KEYVALUE_TYPE: memory
      VIKUNJA_REDIS_HOST: ""
      VIKUNJA_SERVICE_ENABLEREGISTRATION: "true"
      VIKUNJA_SERVICE_INTERFACE: :3456
      VIKUNJA_SERVICE_PUBLICURL: http://localhost:3456/
      VIKUNJA_SERVICE_ROOTPATH: /config
      VIKUNJA_SERVICE_SECRET: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/vikunja:2.8.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3456
        published: "3456"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/vikunja/config
        target: /config
        read_only: false
#   postgresql:
#     cap_drop:
#       - ALL
#     container_name: postgresql
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       POSTGRES_DB: vikunja
#       POSTGRES_PASSWORD: 1ad852d5536a16d8774ed39873c42229WORD
#       POSTGRES_USER: vikunja
#       TZ: Etc/UTC
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/postgresql:18.6
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 5432
#         published: "5432"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/postgresql/config
#         target: /config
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
#       VALKEY_PASSWORD: 737561943604dd68f4fffb442cf0d805WORD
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
