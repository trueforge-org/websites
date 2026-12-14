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
name: external-ip
services:
  external-ip:
    cap_drop:
      - ALL
    container_name: external-ip
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APPRISE_1: ""
      APPRISE_2: ""
      APPRISE_3: ""
      APPRISE_4: ""
      APPRISE_5: ""
      APPRISE_6: ""
      APPRISE_7: ""
      APPRISE_8: ""
      APPRISE_9: ""
      APPRISE_10: ""
      APPRISE_TITLE: EXTERNAL IP
      DELAY: 5m
      NOTIFICATION_TYPE: ""
      PROVIDER: CLOUDFLARE
      PUSHOVER_TITLE: EXTERNAL IP
      PUSHOVER_TOKEN: ""
      PUSHOVER_USER: ""
      RECOVERY_ALERT: "False"
      SAVE_IP: "False"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/external-ip:3be417fe91ba6ab1be2eeb1c2ee218d01470a185
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/external-ip/config
        target: /config
        read_only: false
```
