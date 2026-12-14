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
name: dockovpn
services:
  dockovpn:
    cap_drop:
      - ALL
    container_name: dockovpn
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CRL_DAYS: "3650"
      HOST_ADDR: ""
      HOST_TUN_PORT: "1194"
      NET_ADAPTER: eth0
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dockovpn:1.14.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1194
        published: "1194"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dockovpn/config
        target: /config
        read_only: false
```
