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
name: nextpvr
services:
  nextpvr:
    cap_drop:
      - ALL
    container_name: nextpvr
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      HOST_IP: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/nextpvr:7.1.1.260616
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8866
        published: "8866"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 16891
        published: "16891"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/nextpvr/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/nextpvr/recordings
        target: /recordings
        read_only: false
      - type: bind
        source: /mnt/tank/apps/nextpvr/buffer
        target: /buffer
        read_only: false
```
