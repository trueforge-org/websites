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
name: arma3exilemod
services:
  arma3exilemod:
    cap_drop:
      - ALL
    container_name: arma3exilemod
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_PORT: "2302"
      STEAM_APP_IDS: "233780"
      STEAM_PASSWORD: ""
      STEAM_USERNAME: anonymous
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/arma3exilemod:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2302
        published: "2302"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2303
        published: "2303"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2304
        published: "2304"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2305
        published: "2305"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2306
        published: "2306"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/arma3exilemod/config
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
      MARIADB_DATABASE: arma3exilemod
      MARIADB_PASSWORD: e7ef3a8c5b83983ff979c793ce1e2248WORD
      MARIADB_ROOT_PASSWORD: 4a42ccd605b2ce314423a272c5aa02ffWORD
      MARIADB_USER: arma3exilemod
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
