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
name: chivalry-medievalwarfare
services:
  chivalry-medievalwarfare:
    cap_drop:
      - ALL
    container_name: chivalry-medievalwarfare
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_PWD: ""
      GAME_ID: "220070"
      GAME_PARAMS: ?port=7000?queryport=7010
      GAME_PARAMS_EXTRA: -seekfreeloadingserver
      MAP: aocffa-moor_p
      TZ: Etc/UTC
      VALIDATE: "false"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/chivalry-medievalwarfare:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7000
        published: "7000"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7010
        published: "7010"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/chivalry-medievalwarfare/config
        target: /config
        read_only: false
```
