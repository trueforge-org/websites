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
#       MONGODB_PASSWORD: 8225fdb5dd8e0bd57e41c5413be80c62WORD
#       MONGODB_ROOT_PASSWORD: b9b626ea777e3bb46947775e296afee8WORD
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
