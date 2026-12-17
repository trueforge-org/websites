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
name: picoshare
services:
  picoshare:
    cap_drop:
      - ALL
    container_name: picoshare
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      LITESTREAM_ACCESS_KEY_ID: ""
      LITESTREAM_BUCKET: ""
      LITESTREAM_ENDPOINT: ""
      LITESTREAM_PATH: db
      LITESTREAM_RETENTION: 72h
      LITESTREAM_SECRET_ACCESS_KEY: ""
      PORT: "4001"
      PS_BEHIND_PROXY: ""
      PS_SHARED_SECRET: ""
      PS_SHARED_SECRET_FILE: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/picoshare:1.5.5
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4001
        published: "4001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/picoshare/config
        target: /config
        read_only: false
```
