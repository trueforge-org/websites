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
name: ring-mqtt
services:
  mosquitto:
    cap_drop:
      - ALL
    container_name: mosquitto
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mosquitto:2.0.22
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 1883
        published: "1883"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mosquitto/config
        target: /mosquitto/config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/mosquitto/configinc
        target: /mosquitto/configinc
        read_only: false
      - type: bind
        source: /mnt/tank/apps/mosquitto/data
        target: /mosquitto/data
        read_only: false
  ring-mqtt:
    cap_drop:
      - ALL
    container_name: ring-mqtt
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ring-mqtt:5.9.3
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 55123
        published: "55123"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8554
        published: "8554"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ring-mqtt/config
        target: /config
        read_only: false
```
