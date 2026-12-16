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
name: photoprism
services:
  photoprism:
    cap_drop:
      - ALL
    container_name: photoprism
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      PHOTOPRISM_ADMIN_PASSWORD: ""
      PHOTOPRISM_DATABASE_DRIVER: sqlite
      PHOTOPRISM_SITE_URL: http://localhost:2342/
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/photoprism:261029-963b58c50
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2342
        published: "2342"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/photoprism/config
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
#       MARIADB_DATABASE: photoprism
#       MARIADB_PASSWORD: 0b76c7da0db0e78fa7f6946b1885ad68WORD
#       MARIADB_ROOT_PASSWORD: 21ae35139b4eb89ca5f9f41aea55fc5eWORD
#       MARIADB_USER: photoprism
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
