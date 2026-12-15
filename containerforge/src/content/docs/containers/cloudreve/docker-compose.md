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
name: cloudreve
services:
  cloudreve:
    cap_drop:
      - ALL
    container_name: cloudreve
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CR_CONF_Database.Host: ""
      CR_CONF_Database.Name: ""
      CR_CONF_Database.Password: ""
      CR_CONF_Database.Port: ""
      CR_CONF_Database.Type: sqlite
      CR_CONF_Database.User: ""
      CR_CONF_Redis.Server: ""
      CR_CONF_System.Listen: :5212
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/cloudreve:4.20.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5212
        published: "5212"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/cloudreve/config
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
#       POSTGRES_DB: cloudreve
#       POSTGRES_PASSWORD: e3b5fe0ae50982feefd96a13cba16e25WORD
#       POSTGRES_USER: cloudreve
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
#   valkey:
#     cap_drop:
#       - ALL
#     container_name: valkey
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       TZ: Etc/UTC
#       VALKEY_APPENDONLY: "yes"
#       VALKEY_DATA_DIR: /config
#       VALKEY_PASSWORD: 91dd3dabebcbd1cd855aab5de4e5d036WORD
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/valkey:9.0.4
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 6379
#         published: "6379"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/valkey/config
#         target: /config
```
