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
name: fmd2-wine
services:
  fmd2-wine:
    cap_drop:
      - ALL
    container_name: fmd2-wine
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
    image: ghcr.io/trueforge-org/fmd2-wine:2.0.34.5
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
        source: /mnt/tank/apps/fmd2-wine/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/fmd2-wine/downloads
        target: /downloads
        read_only: false
```
