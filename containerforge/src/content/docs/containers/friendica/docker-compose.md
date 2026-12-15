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
      f0fa95e484eeb937f7559ff633c88608WORD: ""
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
      MARIADB_PASSWORD: b6fbaf914e0b12110408e1bc543f4123WORD
      MARIADB_ROOT_PASSWORD: 5d5c06012dd7c0e65c51ff29e631bb70WORD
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
#       VALKEY_PASSWORD: 6107c0f33fc44682550b0781b1137bb2WORD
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
