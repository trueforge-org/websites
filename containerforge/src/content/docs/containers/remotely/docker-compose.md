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
name: remotely
services:
  remotely:
    cap_drop:
      - ALL
    container_name: remotely
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ASPNETCORE_HTTP_PORTS: "5000"
      Remotely_ApplicationOptions__DbProvider: SQLite
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/remotely:v2024.08.07.0819
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5000
        published: "5000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/remotely/config
        target: /config
        read_only: false
```
