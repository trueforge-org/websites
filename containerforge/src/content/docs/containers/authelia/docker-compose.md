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
name: authelia
services:
  authelia:
    cap_drop:
      - ALL
    container_name: authelia
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      X_AUTHELIA_CONFIG: /config/configuration.yml
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/authelia:4.39.28
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9091
        published: "9091"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/authelia/config
        target: /config
        read_only: false
```
