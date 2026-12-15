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
name: clarkson
services:
  clarkson:
    cap_drop:
      - ALL
    container_name: clarkson
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_PORT: "3000"
      ENABLE_REGISTRATIONS: "false"
      MYSQL_HOST: mariadb
      b47f6395f847bc2334a67f2fb4ac3a8bWORD: ""
      MYSQL_USERNAME: clarkson
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/clarkson:1.1.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
#   mariadb:
#     cap_drop:
#       - ALL
#     container_name: mariadb
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       MARIADB_DATABASE: clarkson
#       MARIADB_PASSWORD: f3a3236eeabe838936fe1a85ba75a44eWORD
#       MARIADB_ROOT_PASSWORD: fd70fdcf4e6c302f5df73310e3a75c6fWORD
#       MARIADB_USER: clarkson
#       TZ: Etc/UTC
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/mariadb:11.8.6
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 3306
#         published: "3306"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/mariadb/config
#         target: /config
```
