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
name: rickroll
services:
  rickroll:
    cap_drop:
      - ALL
    container_name: rickroll
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      HEADLINE: ""
      HEIGHT: 100vh
      LOOP: "true"
      OBJECT_FIT: cover
      TITLE: Rickroll
      TZ: Etc/UTC
      WIDTH: 100%
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/rickroll:db8d928c7a6af1b7cd4b4b12653ef5f1ec161fee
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
        source: /mnt/tank/apps/rickroll/config
        target: /config
        read_only: false
```
