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
      POSTGRES_PASSWORD: 0912ce555a518d569b8b9fce0e229741WORD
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
      POSTGRES_PASSWORD: 0912ce555a518d569b8b9fce0e229741WORD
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
