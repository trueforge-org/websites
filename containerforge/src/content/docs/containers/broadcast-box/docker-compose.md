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
name: broadcast-box
services:
  broadcast-box:
    cap_drop:
      - ALL
    container_name: broadcast-box
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FRONTEND_ADMIN_TOKEN: ""
      HTTP_ADDRESS: :8080
      INCLUDE_PUBLIC_IP_IN_NAT_1_TO_1_IP: ""
      LOGGING_ENABLED: "false"
      LOGGING_LEVEL: INFO
      NAT_1_TO_1_IP: ""
      NETWORK_TEST_ON_START: "false"
      STREAM_PROFILE_PATH: /config/profiles
      STREAM_PROFILE_POLICY: ANYONE_WITH_RESERVED
      TZ: Etc/UTC
      UDP_MUX_PORT: "8080"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/broadcast-box:v2.1.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/broadcast-box/config
        target: /config
        read_only: false
```
