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
name: wisemapping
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
      POSTGRES_DB: wisemapping
      POSTGRES_PASSWORD: 536c748afc3f5e6582beda04b79085d5WORD
      POSTGRES_USER: wisemapping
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
  wisemapping:
    cap_drop:
      - ALL
    container_name: wisemapping
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      JAVA_OPTS: -XX:InitialRAMPercentage=60 -XX:MaxRAMPercentage=60
      TZ: Etc/UTC
      WISEMAPPING_DB_PASSWORD: ""
      WISEMAPPING_DB_URL: ""
      WISEMAPPING_DB_USER: wisemapping
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/wisemapping:6.0.11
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
        source: /mnt/tank/apps/wisemapping/config
        target: /config
        read_only: false
```
