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
      MARIADB_PASSWORD: 3ea45a2b85aab37ff3bceaf2375d278cWORD
      MARIADB_ROOT_PASSWORD: e43e9ea6a9d499c7ae472b9898efb45cWORD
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
