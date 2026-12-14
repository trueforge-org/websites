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
name: thunderbird
services:
  thunderbird:
    cap_drop:
      - ALL
    container_name: thunderbird
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CUSTOM_DEPTH: "16"
      CUSTOM_RES_H: "768"
      CUSTOM_RES_W: "1024"
      THUNDERBIRD_LANG: en-US
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/thunderbird:161.0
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
        source: /mnt/tank/apps/thunderbird/config
        target: /config
        read_only: false
```
