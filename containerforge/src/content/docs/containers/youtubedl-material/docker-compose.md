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
name: youtubedl-material
services:
  youtubedl-material:
    cap_drop:
      - ALL
    container_name: youtubedl-material
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      ytdl_mongodb_connection_string: ""
      ytdl_port: "17442"
      ytdl_use_local_db: "true"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/youtubedl-material:4.3.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 17442
        published: "17442"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/youtubedl-material/config
        target: /config
        read_only: false
#   mongodb:
#     cap_drop:
#       - ALL
#     container_name: mongodb
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       MONGODB_DATABASE: MYMONGODBDB
#       MONGODB_PASSWORD: eeae1e8956f33a4091402218fe3d2b8cWORD
#       MONGODB_ROOT_PASSWORD: 8bf79f76431ac9f0d313d9db8feb76beWORD
#       MONGODB_USERNAME: MYMONGODBUSER
#       TZ: Etc/UTC
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/mongodb:9.0.4
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 27017
#         published: "27017"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/mongodb/config
#         target: /config
```
