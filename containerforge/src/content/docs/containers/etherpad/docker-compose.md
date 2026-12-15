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
name: etherpad
services:
  etherpad:
    cap_drop:
      - ALL
    container_name: etherpad
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_PASSWORD: ""
      DB_FILENAME: /config/etherpad.sq3
      DB_HOST: ""
      DB_NAME: ""
      DB_PASS: ""
      DB_PORT: ""
      DB_TYPE: sqlite
      DB_USER: ""
      IP: 0.0.0.0
      PORT: "9001"
      TZ: Etc/UTC
      USER_PASSWORD: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/etherpad:3.3.22
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9001
        published: "9001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/etherpad/config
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
#       POSTGRES_DB: etherpad
#       POSTGRES_PASSWORD: 89c0825b8479c359b6ccd555fb860634WORD
#       POSTGRES_USER: etherpad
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
