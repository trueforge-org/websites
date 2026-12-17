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
name: hasty-paste
services:
  hasty-paste:
    cap_drop:
      - ALL
    container_name: hasty-paste
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ATTACHMENTS_PATH: /config/data/attachments
      AUTH_TOKEN_SECRET: ""
      BIND__HOST: 0.0.0.0
      BIND__PORT: "8080"
      DB_URI: sqlite:///config/data/db.sqlite
      PUBLIC_URL: http://localhost:8080
      SESSION_SECRET: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/hasty-paste:2.5.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/hasty-paste/config
        target: /config
        read_only: false
```
