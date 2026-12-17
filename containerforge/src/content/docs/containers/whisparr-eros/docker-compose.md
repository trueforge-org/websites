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
name: whisparr-eros
services:
  whisparr-eros:
    cap_drop:
      - ALL
    container_name: whisparr-eros
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DB_DATABASE: whisparr-eros
      DB_HOST: postgresql
      DB_LOGSDB: whisparr-eros-log
      DB_PASSWORD: dc07f7ddafbd2500c8824f15d1c2e402WORD
      DB_PORT: "5432"
      DB_TYPE: sqlite
      DB_USER: whisparr-eros
      TZ: Etc/UTC
      UMASK: "002"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/whisparr-eros:3.3.3-release.683
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6969
        published: "6969"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/whisparr-eros/config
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
#       POSTGRES_DB: whisparr-eros
#       POSTGRES_PASSWORD: dc07f7ddafbd2500c8824f15d1c2e402WORD
#       POSTGRES_USER: whisparr-eros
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
