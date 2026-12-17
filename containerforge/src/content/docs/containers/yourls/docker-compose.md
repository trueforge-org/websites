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
name: yourls
services:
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
      MARIADB_DATABASE: yourls
      MARIADB_PASSWORD: 268a20487c65ccc51de55e8488791109WORD
      MARIADB_ROOT_PASSWORD: e2c0c0d4c393dbbb76f2747cd8feba25WORD
      MARIADB_USER: yourls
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
  yourls:
    cap_drop:
      - ALL
    container_name: yourls
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      YOURLS_COOKIEKEY: ""
      YOURLS_DB_HOST: mariadb
      YOURLS_DB_NAME: yourls
      YOURLS_DB_PASS: 268a20487c65ccc51de55e8488791109WORD
      YOURLS_DB_PREFIX: yourls_
      YOURLS_DB_USER: yourls
      YOURLS_PRIVATE: "true"
      YOURLS_SITE: http://localhost:8080
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/yourls:1.10.6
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
        source: /mnt/tank/apps/yourls/config
        target: /config
        read_only: false
```
