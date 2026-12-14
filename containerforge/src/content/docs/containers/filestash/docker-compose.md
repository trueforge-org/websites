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
name: filestash
services:
  filestash:
    cap_drop:
      - ALL
    container_name: filestash
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_PASSWORD: ""
      APPLICATION_URL: ""
      CONFIG_SECRET: ""
      FILESTASH_PORT: "8334"
      LOG_LEVEL: INFO
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/filestash:331fb8be7255a0a24a16c3f7c1e6710ffec428c6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8334
        published: "8334"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/filestash/config
        target: /config
        read_only: false
```
