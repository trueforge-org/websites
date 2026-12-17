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
name: anything-llm
services:
  anything-llm:
    cap_drop:
      - ALL
    container_name: anything-llm
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      JWT_SECRET: ""
      PASSWORDLOWERCASE: "1"
      PASSWORDMAXCHAR: "250"
      PASSWORDMINCHAR: "8"
      PASSWORDNUMERIC: "1"
      PASSWORDREQUIREMENTS: "4"
      PASSWORDSYMBOL: "1"
      PASSWORDUPPERCASE: "1"
      SERVER_PORT: "3001"
      STORAGE_DIR: /config/storage
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/anything-llm:1.21.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3001
        published: "3001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/anything-llm/config
        target: /config
        read_only: false
```
