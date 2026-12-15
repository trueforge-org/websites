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
name: wisemapping
services:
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
      POSTGRES_DB: wisemapping
      POSTGRES_PASSWORD: fabff962a4df8c5d8cec90607b98c08eWORD
      POSTGRES_USER: wisemapping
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
  wisemapping:
    cap_drop:
      - ALL
    container_name: wisemapping
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      JAVA_OPTS: -XX:InitialRAMPercentage=60 -XX:MaxRAMPercentage=60
      TZ: Etc/UTC
      WISEMAPPING_DB_PASSWORD: ""
      WISEMAPPING_DB_URL: ""
      WISEMAPPING_DB_USER: wisemapping
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/wisemapping:6.0.11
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
        source: /mnt/tank/apps/wisemapping/config
        target: /config
        read_only: false
```
