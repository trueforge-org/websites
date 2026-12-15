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
name: series-troxide
services:
  series-troxide:
    cap_drop:
      - ALL
    container_name: series-troxide
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CUSTOM_HTTPS_PORT: "3001"
      CUSTOM_PORT: "3000"
      CUSTOM_USER: apps
      PASSWORD: ""
      SUBFOLDER: /
      TITLE: Series-Troxide
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/series-troxide:0.5.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3001
        published: "3001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/series-troxide/config
        target: /config
        read_only: false
```
