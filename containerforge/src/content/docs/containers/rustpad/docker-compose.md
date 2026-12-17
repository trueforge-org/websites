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
name: rustpad
services:
  rustpad:
    cap_drop:
      - ALL
    container_name: rustpad
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      EXPIRY_DAYS: "1"
      PORT: "3030"
      RUST_LOG: info
      SQLITE_URI: sqlite:///config/rustpad_db.db
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/rustpad:54e4a9383c84d7317af42a7ddb177ce8bcba058d
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3030
        published: "3030"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/rustpad/config
        target: /config
        read_only: false
```
