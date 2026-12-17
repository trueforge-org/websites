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
name: tvhproxy
services:
  tvheadend:
    cap_drop:
      - ALL
    container_name: tvheadend
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      RUN_OPTS: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/tvheadend:a87be591fa5f1b0ec9223abe2c52269bcbf31156
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9981
        published: "9981"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9982
        published: "9982"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/tvheadend/config
        target: /config
        read_only: false
  tvhproxy:
    cap_drop:
      - ALL
    container_name: tvhproxy
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TVH_BINDADDR: ""
      TVH_CHUNK_SIZE: "1048576"
      TVH_PROFILE: pass
      TVH_PROXY_URL: http://localhost
      TVH_TUNER_COUNT: "6"
      TVH_URL: http://test:test@localhost:9981
      TVH_WEIGHT: "300"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/tvhproxy:20180108
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5004
        published: "5004"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/tvhproxy/config
        target: /config
        read_only: false
```
