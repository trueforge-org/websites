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
name: chevereto
services:
  chevereto:
    cap_drop:
      - ALL
    container_name: chevereto
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CHEVERETO_DB_HOST: mariadb
      CHEVERETO_DB_NAME: chevereto
      CHEVERETO_DB_PASS: cf34e2ec034b1bfe569ad3d6f2a45250WORD
      CHEVERETO_DB_PORT: "3306"
      CHEVERETO_DB_USER: chevereto
      CHEVERETO_HOSTNAME: localhost
      CHEVERETO_HTTPS: "1"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/chevereto:1.6.2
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
        source: /mnt/tank/apps/chevereto/config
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
      MARIADB_DATABASE: chevereto
      MARIADB_PASSWORD: cf34e2ec034b1bfe569ad3d6f2a45250WORD
      MARIADB_ROOT_PASSWORD: d48e26d5eb351b0416df179120b8cb44WORD
      MARIADB_USER: chevereto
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
