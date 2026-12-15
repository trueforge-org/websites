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
name: friendica
services:
  friendica:
    cap_drop:
      - ALL
    container_name: friendica
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FRIENDICA_ADMIN_MAIL: ""
      FRIENDICA_URL: ""
      MYSQL_DATABASE: ""
      MYSQL_HOST: ""
      0d8773fba39bd9a2440465fec6b12985WORD: ""
      MYSQL_PORT: "3306"
      MYSQL_USER: ""
      PHP_MEMORY_LIMIT: 512M
      PHP_UPLOAD_LIMIT: 512M
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/friendica:2026.05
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
        source: /mnt/tank/apps/friendica/config
        target: /config
        read_only: false
  mariadb:
    cap_drop:
      - ALL
    container_name: mariadb
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MARIADB_DATABASE: friendica
      MARIADB_PASSWORD: 7b34a66b139e621160338b8926a2fbbcWORD
      MARIADB_ROOT_PASSWORD: ab10ad1c2388a00318380ca12a1dba02WORD
      MARIADB_USER: friendica
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mariadb:11.8.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3306
        published: "3306"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mariadb/config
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
#       VALKEY_PASSWORD: 4b68a22ad1a6af298e2abfb53bdbd9c3WORD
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
