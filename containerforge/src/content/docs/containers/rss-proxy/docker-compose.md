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
name: rss-proxy
services:
  rss-proxy:
    cap_drop:
      - ALL
    container_name: rss-proxy
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_ACTIVE_PROFILES: legacy,cache,static
      APP_ACTUATOR_PASSWORD: ""
      APP_API_GATEWAY_URL: http://localhost:8080
      APP_AUTHENTICATION: authRoot
      APP_HOST_URL: http://localhost:8080
      APP_JWT_SECRET: ""
      APP_LOG_LEVEL: error
      APP_ROOT_EMAIL: admin@localhost
      APP_ROOT_SECRET_KEY: ""
      APP_TIMEZONE: Etc/UTC
      APP_WHITELISTED_HOSTS: ""
      AUTH_TOKEN_ANONYMOUS_VALIDFORDAYS: "3"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/rss-proxy:2.1.1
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
        source: /mnt/tank/apps/rss-proxy/config
        target: /config
        read_only: false
```
