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
name: sheetable
services:
  sheetable:
    cap_drop:
      - ALL
    container_name: sheetable
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_EMAIL: admin@admin.com
      ADMIN_PASSWORD: sheetable
      API_SECRET: ""
      CONFIG_PATH: /config/
      DB_DRIVER: sqlite
      DB_HOST: ""
      DB_NAME: ""
      DB_PASSWORD: ""
      DB_PORT: "5432"
      DB_USER: ""
      DEV: ""
      PORT: "8080"
      SERVER_URL: ""
      SMTP_ENABLED: "0"
      SMTP_FROM: ""
      SMTP_HOST_SERVER_PORT: ""
      SMTP_PASSWORD: ""
      SMTP_SERVER_ADDR: ""
      SMTP_USERNAME: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/sheetable:0.8.1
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
        source: /mnt/tank/apps/sheetable/config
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
#       POSTGRES_DB: sheetable
#       POSTGRES_PASSWORD: 0f6f43dc5c0dbdcc9cb52d038c4e4bbdWORD
#       POSTGRES_USER: sheetable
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
