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
name: leaf2mqtt
services:
  leaf2mqtt:
    cap_drop:
      - ALL
    container_name: leaf2mqtt
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CHARGING_UPDATE_INTERVAL_MINUTES: "15"
      COMMAND_ATTEMPTS: "1"
      LEAF_PASSWORD: placeholder-password
      LEAF_TYPE: newerThanMay2019
      LEAF_USERNAME: placeholder-user
      LOG_LEVEL: Warning
      MQTT_BASE_TOPIC: leaf
      MQTT_HOST: ""
      MQTT_PASSWORD: ""
      MQTT_PORT: "1883"
      MQTT_USERNAME: ""
      TZ: Etc/UTC
      UPDATE_INTERVAL_MINUTES: "60"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/leaf2mqtt:v0.6
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/leaf2mqtt/config
        target: /config
        read_only: false
```
