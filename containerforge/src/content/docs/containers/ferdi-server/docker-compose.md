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
name: ferdi-server
services:
  ferdi-server:
    cap_drop:
      - ALL
    container_name: ferdi-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_KEY: ""
      APP_URL: ""
      CONNECT_WITH_FRANZ: "false"
      DATA_DIR: /config/data
      DB_CONNECTION: sqlite
      DB_DATABASE: ferdium
      DB_HOST: ""
      DB_PASSWORD: ""
      DB_PORT: "5432"
      DB_SSL: "false"
      DB_USER: ""
      IS_CREATION_ENABLED: "true"
      IS_DASHBOARD_ENABLED: "true"
      IS_REGISTRATION_ENABLED: "true"
      JWT_USE_PEM: "true"
      MAIL_CONNECTION: smtp
      MAIL_PASSWORD: ""
      MAIL_SENDER: ""
      MAIL_SSL: ""
      MAIL_USERNAME: ""
      NODE_ENV: production
      SMTP_HOST: ""
      SMTP_PORT: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ferdi-server:2.0.14
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3333
        published: "3333"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ferdi-server/config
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
#       POSTGRES_DB: ferdi-server
#       POSTGRES_PASSWORD: e4e00ea34606a754188bc9b41359c1fbWORD
#       POSTGRES_USER: ferdi-server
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
