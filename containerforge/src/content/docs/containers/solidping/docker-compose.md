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
name: solidping
services:
  solidping:
    cap_drop:
      - ALL
    container_name: solidping
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SP_ADMIN_EMAIL: ""
      SP_ADMIN_PASSWORD: ""
      SP_DB_DIR: /config
      SP_DB_TYPE: sqlite
      SP_DB_URL: ""
      SP_FILESTORAGE_LOCAL_ROOT: /config/files
      SP_SERVER_LISTEN: :4000
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/solidping:0.69.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4000
        published: "4000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/solidping/config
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
#       POSTGRES_DB: solidping
#       POSTGRES_PASSWORD: f7c2d19edfb30d2c0c4c3edad68d21caWORD
#       POSTGRES_USER: solidping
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
