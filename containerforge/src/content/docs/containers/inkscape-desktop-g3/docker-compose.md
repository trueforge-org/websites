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
name: inkscape-desktop-g3
services:
  inkscape-desktop-g3:
    cap_drop:
      - ALL
    container_name: inkscape-desktop-g3
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      NOVNC_PORT: "6901"
      TZ: Etc/UTC
      VNC_COL_DEPTH: "24"
      VNC_PORT: "5901"
      VNC_PW: ""
      VNC_RESOLUTION: 1360x768
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/inkscape-desktop-g3:1.4.3
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 6901
        published: "6901"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5901
        published: "5901"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/inkscape-desktop-g3/config
        target: /config
        read_only: false
```
