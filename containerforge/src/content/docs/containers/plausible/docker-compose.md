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
name: plausible
services:
  clickhouse:
    cap_drop:
      - ALL
    container_name: clickhouse
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CLICKHOUSE_DB: MYCLICKHOUSEDB
      CLICKHOUSE_DEFAULT_ACCESS_MANAGEMENT: "0"
      CLICKHOUSE_PASSWORD: 163968ba0b11f4977f62df3758e7306dWORD
      CLICKHOUSE_USER: MYCLICKHOUSEUSER
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/clickhouse:26.10.2.103
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8123
        published: "8123"
        protocol: http
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9000
        published: "9000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/clickhouse/config
        target: /config
        read_only: false
  plausible:
    cap_drop:
      - ALL
    container_name: plausible
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BASE_URL: http://localhost:8000
      CLICKHOUSE_DATABASE_URL: ""
      DATABASE_URL: ""
      LISTEN_IP: 0.0.0.0
      SECRET_KEY_BASE: ""
      TOTP_VAULT_KEY: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/plausible:3.2.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8000
        published: "8000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/plausible/config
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
      POSTGRES_DB: plausible
      POSTGRES_PASSWORD: 3615b137932364acba095369848ebd6eWORD
      POSTGRES_USER: plausible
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
