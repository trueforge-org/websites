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
name: discordgsm
services:
  discordgsm:
    cap_drop:
      - ALL
    container_name: discordgsm
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_DEBUG: "false"
      APP_PUBLIC: "false"
      APP_TOKEN: ""
      COMMAND_QUERY_PUBLIC: "false"
      DATABASE_URL: ""
      DB_CONNECTION: sqlite
      POSTGRES_SSL_MODE: require
      TASK_QUERY_SERVER: "60"
      TASK_QUERY_SERVER_TIMEOUT: "15"
      TZ: Etc/UTC
      WHITELIST_GUILDS: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/discordgsm:2.20.1
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/discordgsm/config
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
#       POSTGRES_DB: discordgsm
#       POSTGRES_PASSWORD: fc4a6e8ec0f9a7d264b51118c21010aeWORD
#       POSTGRES_USER: discordgsm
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
