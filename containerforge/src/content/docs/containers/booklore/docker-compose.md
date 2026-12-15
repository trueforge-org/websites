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
      MARIADB_PASSWORD: 8620a56488e678fba9f52cb9e96d2cbdWORD
      MARIADB_ROOT_PASSWORD: 9c7d979a2752627fbff5e4985f07f261WORD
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
