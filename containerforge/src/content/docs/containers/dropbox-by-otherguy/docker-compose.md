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
name: dropbox-by-otherguy
services:
  dropbox-by-otherguy:
    cap_drop:
      - ALL
    container_name: dropbox-by-otherguy
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DROPBOX_SKIP_UPDATE: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dropbox-by-otherguy:2026-11-23
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 17500
        published: "17500"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dropbox-by-otherguy/config
        target: /config
        read_only: false
```
