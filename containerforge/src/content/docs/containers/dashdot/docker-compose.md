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
name: dashdot
services:
  dashdot:
    cap_drop:
      - ALL
    container_name: dashdot
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DASHDOT_ACCEPT_OOKLA_EULA: "false"
      DASHDOT_PORT: "3001"
      DASHDOT_ROUTING_PATH: /
      DASHDOT_RUNNING_IN_DOCKER: "true"
      DASHDOT_SHOW_HOST: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dashdot:7.0.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3001
        published: "3001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
```
