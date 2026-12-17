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
name: hedgedoc
services:
  hedgedoc:
    cap_drop:
      - ALL
    container_name: hedgedoc
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CMD_ALLOW_ANONYMOUS: "true"
      CMD_ALLOW_FREEURL: "false"
      CMD_DB_DIALECT: postgres
      CMD_DOMAIN: ""
      CMD_PROTOCOL_USESSL: "false"
      CMD_SESSION_SECRET: ""
      CMD_URL_ADDPORT: "false"
      DB_HOST: postgresql
      DB_NAME: hedgedoc
      DB_PASS: f4a6d3554dd7e3c7208934860d53704cWORD
      DB_PORT: "5432"
      DB_USER: hedgedoc
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/hedgedoc:1.12.3
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/hedgedoc/config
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
      POSTGRES_DB: hedgedoc
      POSTGRES_PASSWORD: f4a6d3554dd7e3c7208934860d53704cWORD
      POSTGRES_USER: hedgedoc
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
