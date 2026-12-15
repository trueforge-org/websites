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
      CHEVERETO_DB_PASS: 31a81c7b9d636fe5b73405a4a4ea2ef5WORD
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
      MARIADB_PASSWORD: 31a81c7b9d636fe5b73405a4a4ea2ef5WORD
      MARIADB_ROOT_PASSWORD: bdfc377bf6202089f70ade882aa03a71WORD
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
