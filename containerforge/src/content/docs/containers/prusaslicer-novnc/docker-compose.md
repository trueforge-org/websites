---
title: Docker-Compose
---

Every docker-container we build, can be easily loaded using a docker-compose file.

This is the same file our container tests use as their base, so the stack (including any dependencies such as a database) is known to start.
The `x-forgetool` block is only metadata for our tooling and is ignored by docker compose.
Optional dependencies and env-vars are commented out.

Please do check the application source for installation instructions and any env-vars and ports that are not managed/created by us.

Source: [{{ SOURCE }}]({{ SOURCE }})

## docker-compose.yaml

```yaml
name: prusaslicer-novnc
services:
  prusaslicer-novnc:
    cap_drop:
      - ALL
    container_name: prusaslicer-novnc
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CUSTOM_HTTPS_PORT: "3001"
      CUSTOM_PORT: "3000"
      CUSTOM_USER: apps
      PASSWORD: ""
      SUBFOLDER: /
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/prusaslicer-novnc:2.9.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3001
        published: "3001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/prusaslicer-novnc/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/prusaslicer-novnc/prints
        target: /prints
        read_only: false
```
