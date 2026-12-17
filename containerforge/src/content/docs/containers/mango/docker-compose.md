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
name: mango
services:
  mango:
    cap_drop:
      - ALL
    container_name: mango
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CONFIG_PATH: /config/config.yml
      LIBRARY_PATH: /data
      LOG_LEVEL: info
      PORT: "9000"
      SCAN_INTERVAL_MINUTES: "5"
      SESSION_SECRET: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mango:0.27.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9000
        published: "9000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mango/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/mango/data
        target: /data
        read_only: false
```
