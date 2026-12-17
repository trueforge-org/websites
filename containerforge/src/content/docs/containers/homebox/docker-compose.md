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
name: homebox
services:
  homebox:
    cap_drop:
      - ALL
    container_name: homebox
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      HBOX_DATABASE_DRIVER: sqlite3
      HBOX_DATABASE_SQLITE_PATH: /config/homebox.db?_pragma=busy_timeout=2000&_pragma=journal_mode=WAL&_fk=1&_time_format=sqlite
      HBOX_LOG_FORMAT: text
      HBOX_LOG_LEVEL: info
      HBOX_MODE: production
      HBOX_WEB_HOST: 0.0.0.0
      HBOX_WEB_PORT: "7745"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/homebox:0.27.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7745
        published: "7745"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/homebox/config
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
#       POSTGRES_DB: homebox
#       POSTGRES_PASSWORD: 41661c9f85800eb419ff518aad30639dWORD
#       POSTGRES_USER: homebox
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
```
