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
name: firezone
services:
  firezone:
    cap_drop:
      - ALL
    container_name: firezone
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      COOKIE_ENCRYPTION_SALT: ""
      COOKIE_SIGNING_SALT: ""
      DATABASE_ENCRYPTION_KEY: ""
      DATABASE_HOST: postgres
      DATABASE_NAME: firezone
      DATABASE_PASSWORD: ""
      DATABASE_PORT: "5432"
      DATABASE_USER: postgres
      DEFAULT_ADMIN_EMAIL: ""
      DEFAULT_ADMIN_PASSWORD: ""
      EXTERNAL_URL: http://localhost:13000
      GUARDIAN_SECRET_KEY: ""
      LIVE_VIEW_SIGNING_SALT: ""
      PHOENIX_HTTP_PORT: "13000"
      RESET_ADMIN_ON_BOOT: "false"
      SECRET_KEY_BASE: ""
      TELEMETRY_ENABLED: "false"
      TZ: Etc/UTC
      WIREGUARD_INTERFACE_NAME: wg-firezone
      WIREGUARD_PORT: "51820"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/firezone:0.7.36
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 13000
        published: "13000"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 51820
        published: "51820"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/firezone/config
        target: /config
        read_only: false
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
      POSTGRES_DB: firezone
      POSTGRES_PASSWORD: f85975612b6aef550492939d9a1edaa1WORD
      POSTGRES_USER: firezone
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
```
