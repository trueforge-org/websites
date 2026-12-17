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
name: deepstack
services:
  deepstack:
    cap_drop:
      - ALL
    container_name: deepstack
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN-KEY: ""
      API-KEY: ""
      MODE: Medium
      TZ: Etc/UTC
      VISION-CUSTOM: "False"
      VISION-DETECTION: "False"
      VISION-ENHANCE: "False"
      VISION-FACE: "False"
      VISION-SCENE: "False"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/deepstack:2022.01.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5000
        published: "5000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/deepstack/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/deepstack/detection
        target: /modelstore/detection
        read_only: false
```
