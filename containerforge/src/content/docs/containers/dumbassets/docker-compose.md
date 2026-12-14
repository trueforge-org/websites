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
name: dumbassets
services:
  dumbassets:
    cap_drop:
      - ALL
    container_name: dumbassets
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APPRISE_URL: ""
      BASE_URL: ""
      CURRENCY_CODE: USD
      CURRENCY_LOCALE: en-US
      DEMO_MODE: "false"
      DUMBASSETS_PIN: ""
      PORT: "3000"
      SESSION_SECRET: ""
      SITE_TITLE: DumbAssets
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dumbassets:1.0.11
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dumbassets/config
        target: /config
        read_only: false
```
