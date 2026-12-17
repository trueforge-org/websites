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
name: slink
services:
  slink:
    cap_drop:
      - ALL
    container_name: slink
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_EMAIL: ""
      ADMIN_PASSWORD: ""
      ADMIN_USERNAME: admin
      IMAGE_MAX_SIZE: 15M
      ORIGIN: http://localhost:3000
      STORAGE_PROVIDER: local
      TZ: Etc/UTC
      USER_ALLOW_REGISTRATION: "true"
      USER_APPROVAL_REQUIRED: "true"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/slink:1.14.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/slink/config
        target: /config
        read_only: false
```
