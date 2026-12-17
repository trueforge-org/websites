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
#       POSTGRES_PASSWORD: 10ae0cce39a9a0311c89a633673d629aWORD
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
