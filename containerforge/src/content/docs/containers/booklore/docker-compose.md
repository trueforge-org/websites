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
name: booklore
services:
  booklore:
    cap_drop:
      - ALL
    container_name: booklore
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BOOKLORE_PORT: "6060"
      DATABASE_HOST: mariadb
      DATABASE_NAME: booklore
      DATABASE_PASSWORD: ""
      DATABASE_PORT: "3306"
      DATABASE_USERNAME: root
      REMOTE_AUTH_ENABLED: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/booklore:v2.4.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6060
        published: "6060"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/booklore/config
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
      MARIADB_DATABASE: booklore
      MARIADB_PASSWORD: c4a0bdda610984743a39b6e06be69c2aWORD
      MARIADB_ROOT_PASSWORD: 35fb3b4e72d14197972ca1c3f4f5ad87WORD
      MARIADB_USER: booklore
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
