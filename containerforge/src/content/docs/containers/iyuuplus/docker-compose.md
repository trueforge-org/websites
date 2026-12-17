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
name: iyuuplus
services:
  iyuuplus:
    cap_drop:
      - ALL
    container_name: iyuuplus
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_ENV: prod
      DB_DATABASE: iyuu
      DB_HOST: ""
      DB_PASSWORD: ""
      DB_PORT: "3306"
      DB_USERNAME: ""
      IYUU_LISTEN_IPV6: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/iyuuplus:6610e577604eecdd5d6bc15af6c5087045eb800c
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8787
        published: "8787"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/iyuuplus/config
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
      MARIADB_DATABASE: iyuuplus
      MARIADB_PASSWORD: ece81f0ffc7baa00e3550513155458d3WORD
      MARIADB_ROOT_PASSWORD: defaf4fca45dec4f2f520f48eb08742bWORD
      MARIADB_USER: iyuuplus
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
