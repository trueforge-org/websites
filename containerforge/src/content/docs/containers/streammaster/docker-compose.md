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
name: streammaster
services:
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
      POSTGRES_DB: streammaster
      POSTGRES_PASSWORD: c810bb3ca26a339eb26fe815e6a16c95WORD
      POSTGRES_USER: streammaster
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
  streammaster:
    cap_drop:
      - ALL
    container_name: streammaster
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      POSTGRES_DB: streammaster
      POSTGRES_HOST: postgresql
      POSTGRES_PASSWORD: c810bb3ca26a339eb26fe815e6a16c95WORD
      POSTGRES_USER: streammaster
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/streammaster:v0.15.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7095
        published: "7095"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/streammaster/config
        target: /config
        read_only: false
```
