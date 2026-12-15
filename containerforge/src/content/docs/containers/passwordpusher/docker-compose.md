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
name: passwordpusher
services:
  passwordpusher:
    cap_drop:
      - ALL
    container_name: passwordpusher
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATABASE_URL: sqlite3:storage/db/production.sqlite3
      HTTP_PORT: "8080"
      PWP__HOST_DOMAIN: ""
      PWP__HOST_PROTOCOL: https
      PWP__NO_WORKER: ""
      PWP__OVERRIDE_BASE_URL: ""
      PWP__PROMETHEUS__ENABLED: "false"
      SECRET_KEY_BASE: ""
      TARGET_PORT: "5100"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/passwordpusher:2.17.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5100
        published: "5100"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/passwordpusher/config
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
#       POSTGRES_DB: passwordpusher
#       POSTGRES_PASSWORD: c28a35447b3d84927af59edf143e1057WORD
#       POSTGRES_USER: passwordpusher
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
