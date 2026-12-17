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
name: hass-configurator
services:
  hass-configurator:
    cap_drop:
      - ALL
    container_name: hass-configurator
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      HC_ALLOWED_NETWORKS: ""
      HC_BASEPATH: /hass-config
      HC_ENFORCE_BASEPATH: "true"
      HC_GIT: "false"
      HC_HASS_API: None
      HC_LISTENIP: 0.0.0.0
      HC_LOGLEVEL: info
      HC_PASSWORD: ""
      HC_PORT: "3218"
      HC_USERNAME: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/hass-configurator:0.7.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3218
        published: "3218"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/hass-configurator/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/hass-configurator/hass-config
        target: /hass-config
        read_only: false
```
