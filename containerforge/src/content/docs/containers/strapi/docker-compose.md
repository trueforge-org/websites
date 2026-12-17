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
name: strapi
services:
  strapi:
    cap_drop:
      - ALL
    container_name: strapi
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DATABASE_CLIENT: sqlite
      DATABASE_HOST: ""
      DATABASE_NAME: strapi
      DATABASE_PASSWORD: ""
      DATABASE_PORT: "5432"
      DATABASE_USERNAME: strapi
      HOST: 0.0.0.0
      NODE_ENV: production
      PORT: "1337"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/strapi:5.67.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1337
        published: "1337"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/strapi/config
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
#       POSTGRES_DB: strapi
#       POSTGRES_PASSWORD: 30800baa17a396b874605b8fb50ff8ddWORD
#       POSTGRES_USER: strapi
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
