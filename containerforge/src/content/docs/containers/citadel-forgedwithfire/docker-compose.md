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
name: citadel-forgedwithfire
services:
  citadel-forgedwithfire:
    cap_drop:
      - ALL
    container_name: citadel-forgedwithfire
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_ID: "489650"
      GAME_PARAMS: ""
      TZ: Etc/UTC
      VALIDATE: "false"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/citadel-forgedwithfire:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7777
        published: "7777"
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
        source: /mnt/tank/apps/citadel-forgedwithfire/config
        target: /config
        read_only: false
```
