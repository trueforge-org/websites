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
name: serpbear
services:
  serpbear:
    cap_drop:
      - ALL
    container_name: serpbear
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APIKEY: ""
      NEXT_PUBLIC_APP_URL: http://localhost:3000
      PASSWORD: ""
      PORT: "3000"
      SEARCH_CONSOLE_CLIENT_EMAIL: ""
      SEARCH_CONSOLE_PRIVATE_KEY: ""
      SECRET: ""
      TZ: Etc/UTC
      USER_NAME: admin
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/serpbear:3.1.2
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
        source: /mnt/tank/apps/serpbear/config
        target: /config
        read_only: false
```
