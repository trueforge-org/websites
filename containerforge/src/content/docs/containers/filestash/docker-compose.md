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
name: filestash
services:
  filestash:
    cap_drop:
      - ALL
    container_name: filestash
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_PASSWORD: ""
      APPLICATION_URL: ""
      CONFIG_SECRET: ""
      FILESTASH_PORT: "8334"
      LOG_LEVEL: INFO
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/filestash:331fb8be7255a0a24a16c3f7c1e6710ffec428c6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8334
        published: "8334"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/filestash/config
        target: /config
        read_only: false
```
