---
title: Docker-Compose
---

Every docker-container we build, can be easily loaded using a docker-compose file.

This is the same file our container tests use as their base, so the stack (including any dependencies such as a database) is known to start.
The `x-forgetool` block is only metadata for our tooling and is ignored by docker compose.
Optional dependencies and env-vars are commented out.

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
      BLOG_8eb6e00ff40d95ac2d0edf24eb53a45e: ""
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
#       POSTGRES_PASSWORD: 1d5239429670ee9e71dae085e8b22e21WORD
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
#       MARIADB_PASSWORD: dbd329a8236f7f669266492078ba784aWORD
#       MARIADB_ROOT_PASSWORD: 26ae54e9cc9bb54968974d1e5b55c90eWORD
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
