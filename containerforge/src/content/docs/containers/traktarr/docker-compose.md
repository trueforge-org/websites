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
name: traktarr
services:
  traktarr:
    cap_drop:
      - ALL
    container_name: traktarr
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TRAKTARR_CACHEFILE: /config/cache.db
      TRAKTARR_CONFIG: /config/config.json
      TRAKTARR_LOGFILE: /config/traktarr.log
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/traktarr:1.2.5
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/traktarr/config
        target: /config
        read_only: false
#   sonarr:
#     cap_drop:
#       - ALL
#     container_name: sonarr
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       DB_DATABASE: traktarr
#       DB_HOST: postgresql
#       DB_LOGSDB: traktarr-log
#       DB_PASSWORD: 3fdff25aca1c5c76a0c78a564f708746WORD
#       DB_PORT: "5432"
#       DB_TYPE: sqlite
#       DB_USER: traktarr
#       TZ: Etc/UTC
#       UMASK: "002"
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/sonarr:5.0.0.3119
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 8989
#         published: "8989"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/sonarr/config
#         target: /config
#   radarr:
#     cap_drop:
#       - ALL
#     container_name: radarr
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       DB_DATABASE: traktarr
#       DB_HOST: postgresql
#       DB_LOGSDB: traktarr-log
#       DB_PASSWORD: 3fdff25aca1c5c76a0c78a564f708746WORD
#       DB_PORT: "5432"
#       DB_TYPE: sqlite
#       DB_USER: traktarr
#       TZ: Etc/UTC
#       UMASK: "002"
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/radarr:7.1.1.11035
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 7878
#         published: "7878"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/radarr/config
#         target: /config
```
