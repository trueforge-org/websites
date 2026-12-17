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
name: chromium
services:
  chromium:
    cap_drop:
      - ALL
    container_name: chromium
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CHROMIUM_FLAGS: ""
      CHROMIUM_SANDBOX: "false"
      CUSTOM_HTTPS_PORT: "3001"
      CUSTOM_PORT: "3000"
      CUSTOM_USER: apps
      PASSWORD: ""
      SUBFOLDER: /
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/chromium:156.0.8078.149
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
        source: /mnt/tank/apps/chromium/config
        target: /config
        read_only: false
```
