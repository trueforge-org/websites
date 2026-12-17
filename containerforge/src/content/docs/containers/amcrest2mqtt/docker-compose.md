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
name: amcrest2mqtt
services:
  amcrest2mqtt:
    cap_drop:
      - ALL
    container_name: amcrest2mqtt
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      AMCREST_HOST: ""
      AMCREST_PASSWORD: ""
      AMCREST_PORT: "80"
      AMCREST_USERNAME: admin
      DEVICE_NAME: ""
      HOME_ASSISTANT: "false"
      HOME_ASSISTANT_PREFIX: homeassistant
      MQTT_HOST: localhost
      MQTT_PASSWORD: ""
      MQTT_PORT: "1883"
      MQTT_QOS: "0"
      MQTT_TLS_CA_CERT: ""
      MQTT_TLS_CERT: ""
      MQTT_TLS_ENABLED: "false"
      MQTT_TLS_KEY: ""
      MQTT_USERNAME: ""
      STORAGE_POLL_INTERVAL: "3600"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/amcrest2mqtt:1.0.16
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/amcrest2mqtt/config
        target: /config
        read_only: false
```
