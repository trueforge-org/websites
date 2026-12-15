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
name: spoolman
services:
  spoolman:
    cap_drop:
      - ALL
    container_name: spoolman
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SPOOLMAN_AUTOMATIC_BACKUP: "TRUE"
      SPOOLMAN_DB_HOST: ""
      SPOOLMAN_DB_NAME: ""
      SPOOLMAN_DB_PASSWORD: ""
      SPOOLMAN_DB_PORT: "5432"
      SPOOLMAN_DB_TYPE: sqlite
      SPOOLMAN_DB_USERNAME: ""
      SPOOLMAN_DEBUG_MODE: "FALSE"
      SPOOLMAN_DIR_BACKUPS: /config/backups
      SPOOLMAN_DIR_DATA: /config/data
      SPOOLMAN_DIR_LOGS: /config/logs
      SPOOLMAN_HOST: 0.0.0.0
      SPOOLMAN_LOGGING_LEVEL: INFO
      SPOOLMAN_PORT: "8000"
      SPOOLMAN_UPDATE_CHECK: "TRUE"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/spoolman:0.27.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8000
        published: "8000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/spoolman/config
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
#       POSTGRES_DB: spoolman
#       POSTGRES_PASSWORD: 9168f820694309bc4c8a1570db3eddc7WORD
#       POSTGRES_USER: spoolman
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
