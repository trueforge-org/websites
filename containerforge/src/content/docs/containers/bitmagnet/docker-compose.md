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
name: bitmagnet
services:
  bitmagnet:
    cap_drop:
      - ALL
    container_name: bitmagnet
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      POSTGRES_HOST: ""
      POSTGRES_PASSWORD: ""
      TMDB_API_KEY: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/bitmagnet:0.10.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3333
        published: "3333"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3334
        published: "3334"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3334
        published: "3334"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/bitmagnet/config
        target: /config
        read_only: false
  postgresql:
    cap_drop:
      - ALL
    container_name: postgresql
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      POSTGRES_DB: bitmagnet
      POSTGRES_PASSWORD: ee89f7ca6fafed0f4fba9aebbf08f22aWORD
      POSTGRES_USER: bitmagnet
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/postgresql:18.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5432
        published: "5432"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/postgresql/config
        target: /config
        read_only: false
```
