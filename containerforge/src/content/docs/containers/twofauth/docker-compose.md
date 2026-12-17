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
name: twofauth
services:
  twofauth:
    cap_drop:
      - ALL
    container_name: twofauth
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_DEBUG: "false"
      APP_KEY: ""
      APP_NAME: 2FAuth
      APP_URL: ""
      DB_CONNECTION: sqlite
      DB_DATABASE: /config/database/database.sqlite
      DB_HOST: ""
      DB_PASSWORD: ""
      DB_PORT: "5432"
      DB_USERNAME: ""
      TZ: Etc/UTC
      WEBAUTHN_NAME: 2FAuth
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/twofauth:9.1.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8000
        published: "8000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/twofauth/config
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
#       POSTGRES_DB: twofauth
#       POSTGRES_PASSWORD: 6acec58a0a7b0a75bc6a396d20711da1WORD
#       POSTGRES_USER: twofauth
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
