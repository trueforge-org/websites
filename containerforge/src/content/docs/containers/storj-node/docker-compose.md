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
name: storj-node
services:
  storj-node:
    cap_drop:
      - ALL
    container_name: storj-node
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADDRESS: ""
      EMAIL: ""
      LOG_LEVEL: ""
      STORAGE: 2.0TB
      STORJ_CONSOLE_ADDRESS: 0.0.0.0:14002
      TZ: Etc/UTC
      WALLET: "0x0000000000000000000000000000000000000000"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/storj-node:1.166.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 28967
        published: "28967"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/storj-node/config
        target: /config
        read_only: false
```
