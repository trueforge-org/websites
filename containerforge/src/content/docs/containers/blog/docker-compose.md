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
name: blog
services:
  blog:
    cap_drop:
      - ALL
    container_name: blog
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BLOG_DB_CONNECTION: sqlite
      BLOG_DB_NAME: blog
      BLOG_LANG: en
      BLOG_MYSQL_HOST: ""
      BLOG_448550bfb6a34b0b4b35e3eb0bd12c2f: ""
      BLOG_MYSQL_PORT: ""
      BLOG_MYSQL_USER: ""
      BLOG_NAME: Max Musermann
      BLOG_NICK: demo
      BLOG_PASS: demo
      BLOG_POSTGRES_HOST: ""
      BLOG_POSTGRES_PASS: ""
      BLOG_POSTGRES_PORT: ""
      BLOG_POSTGRES_USER: ""
      BLOG_TITLE: Blog
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/blog:1.5.1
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
        source: /mnt/tank/apps/blog/config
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
#       POSTGRES_DB: blog
#       POSTGRES_PASSWORD: 63a61d2e27b225c486fd5a6d55414e9aWORD
#       POSTGRES_USER: blog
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
#       MARIADB_DATABASE: blog
#       MARIADB_PASSWORD: 85406eaa8e5928f6c8f4a431da9ccdc3WORD
#       MARIADB_ROOT_PASSWORD: 6e07e9d998677cf51a4cbe75684a6cbeWORD
#       MARIADB_USER: blog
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
