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
name: photoview
services:
  photoview:
    cap_drop:
      - ALL
    container_name: photoview
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MAPBOX_TOKEN: ""
      PHOTOVIEW_DATABASE_DRIVER: sqlite
      PHOTOVIEW_LISTEN_PORT: "8080"
      PHOTOVIEW_MEDIA_CACHE: /config/cache
      PHOTOVIEW_POSTGRES_URL: ""
      PHOTOVIEW_SQLITE_PATH: /config/photoview.db
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/photoview:2.4.0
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
        source: /mnt/tank/apps/photoview/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/photoview/photos
        target: /photos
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
#       POSTGRES_DB: photoview
#       POSTGRES_PASSWORD: 9b3c51af6dc752f0803e26353433882dWORD
#       POSTGRES_USER: photoview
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
