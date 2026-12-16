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
      ae7ed5eba6db88a06ddc4bd2bbdbdf50WORD: ""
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
#       MARIADB_PASSWORD: af975b21d4e41ec32828e85d497f6c82WORD
#       MARIADB_ROOT_PASSWORD: d6706d9e464ce9b5ae29c244bc4913aeWORD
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
