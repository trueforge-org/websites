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
name: nginx-proxy-manager
services:
  nginx-proxy-manager:
    cap_drop:
      - ALL
    container_name: nginx-proxy-manager
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_MYSQL_HOST: ""
      DB_MYSQL_NAME: ""
      DB_36661fb7d2dce1b4ea7f24ceaa0cd712WORD: ""
      DB_MYSQL_PORT: "3306"
      DB_MYSQL_USER: ""
      DB_SQLITE_FILE: /data/database.sqlite
      DISABLE_IPV6: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/nginx-proxy-manager:2.17.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 80
        published: "80"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 81
        published: "81"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 443
        published: "443"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/nginx-proxy-manager/config
        target: /config
        read_only: false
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
#       MARIADB_DATABASE: nginx-proxy-manager
#       MARIADB_PASSWORD: 52fcec686bfcf7fe70b9d465a9b555e6WORD
#       MARIADB_ROOT_PASSWORD: 748e638a62b1bc2504eec8084e4c9fd4WORD
#       MARIADB_USER: nginx-proxy-manager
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
