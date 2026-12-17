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
name: cannery
services:
  cannery:
    cap_drop:
      - ALL
    container_name: cannery
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CLOAK_KEY: ""
      DATABASE_URL: ecto://cannery:cfc77c0ea35e838487db27a9fc64d12eWORD@postgresql/cannery
      DISABLE_EMAIL: ""
      ECTO_IPV6: "false"
      EMAIL_FROM: ""
      EMAIL_NAME: Cannery
      HOST: localhost
      LOCALE: en_US
      POOL_SIZE: "10"
      PORT: "4000"
      REGISTRATION: invite
      SECRET_KEY_BASE: ""
      SMTP_HOST: ""
      SMTP_PASSWORD: ""
      SMTP_PORT: "587"
      SMTP_SSL: "false"
      SMTP_USERNAME: ""
      TZ: Etc/UTC
      UPLOADS_PATH: /config/uploads
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/cannery:1.5.17
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4000
        published: "4000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/cannery/config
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
      POSTGRES_DB: cannery
      POSTGRES_PASSWORD: cfc77c0ea35e838487db27a9fc64d12eWORD
      POSTGRES_USER: cannery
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
