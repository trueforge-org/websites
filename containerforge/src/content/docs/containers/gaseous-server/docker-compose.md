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
name: gaseous-server
services:
  gaseous-server:
    cap_drop:
      - ALL
    container_name: gaseous-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ASPNETCORE_URLS: http://+:5198
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/gaseous-server:v1.7.14
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5198
        published: "5198"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/gaseous-server/config
        target: /config
        read_only: false
  mariadb:
    cap_drop:
      - ALL
    container_name: mariadb
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MARIADB_DATABASE: gaseous-server
      MARIADB_PASSWORD: f0391b67489c4af1727befa9b40461e5WORD
      MARIADB_ROOT_PASSWORD: 50e68ba587b1439132669155ccfe5e4eWORD
      MARIADB_USER: gaseous-server
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mariadb:11.8.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3306
        published: "3306"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mariadb/config
        target: /config
        read_only: false
```
