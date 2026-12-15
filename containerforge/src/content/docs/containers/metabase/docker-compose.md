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
name: metabase
services:
  metabase:
    cap_drop:
      - ALL
    container_name: metabase
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      JAVA_OPTS: ""
      JAVA_TIMEZONE: UTC
      MB_DB_CONNECTION_URI: ""
      MB_DB_DBNAME: ""
      MB_DB_FILE: /config/metabase.db
      MB_DB_HOST: ""
      MB_DB_PASS: ""
      MB_DB_PORT: ""
      MB_DB_TYPE: h2
      MB_DB_USER: ""
      MB_JETTY_HOST: 0.0.0.0
      MB_JETTY_PORT: "3000"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/metabase:0.65.10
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
        source: /mnt/tank/apps/metabase/config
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
#       POSTGRES_DB: metabase
#       POSTGRES_PASSWORD: 91cb88e95988a7d95edee928f84aec68WORD
#       POSTGRES_USER: metabase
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
