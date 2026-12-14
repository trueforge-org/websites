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
name: xmrig
services:
  xmrig:
    cap_drop:
      - ALL
    container_name: xmrig
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      XMRIG_DONATE_LEVEL: "1"
      XMRIG_HTTP_ACCESS_TOKEN: ""
      XMRIG_HTTP_PORT: "8080"
      XMRIG_HUGE_PAGES: "true"
      XMRIG_PASS: x
      XMRIG_RIG_ID: ""
      XMRIG_THREADS: ""
      XMRIG_TLS: ""
      XMRIG_URL: ""
      XMRIG_USER: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/xmrig:6.25.0
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/xmrig/config
        target: /config
        read_only: false
```
