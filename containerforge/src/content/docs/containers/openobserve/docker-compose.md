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
name: openobserve
services:
  openobserve:
    cap_drop:
      - ALL
    container_name: openobserve
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      ZO_DATA_DIR: /config/data
      ZO_HTTP_PORT: "5080"
      ZO_ROOT_USER_EMAIL: admin@example.com
      ZO_ROOT_USER_PASSWORD: Placeholder-Change-Me1!
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/openobserve:v1.2.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5080
        published: "5080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/openobserve/config
        target: /config
        read_only: false
```
