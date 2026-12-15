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
name: authentik
services:
  authentik:
    cap_drop:
      - ALL
    container_name: authentik
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      AUTHENTIK_HOST: http://127.0.0.1:9000
      AUTHENTIK_INSECURE: "false"
      AUTHENTIK_TOKEN: placeholder-token
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/authentik:2026.8.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3389
        published: "3389"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6636
        published: "6636"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9300
        published: "9300"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/authentik/config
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
      POSTGRES_DB: authentik
      POSTGRES_PASSWORD: 79c79066425c1ee6d12c62a2db5bbbffWORD
      POSTGRES_USER: authentik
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
