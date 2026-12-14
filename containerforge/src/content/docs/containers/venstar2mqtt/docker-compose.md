---
title: Docker-Compose
---

:::warning

These settings are best-effort and will likely require additional work to implement

:::

Every docker-container we build, can be easily loaded using a docker-compose file.

Please note that any dependencies need to be manually connected (primarily their database names, usernames and passwords.
Any optional dependancies or env-vars are commented out.

Please do check the application source for installation instructions and any env-vars and ports that are not managed/created by us.

Source: [{{ SOURCE }}]({{ SOURCE }})

## docker-compose.yaml

```yaml
name: venstar2mqtt
services:
  venstar2mqtt:
    cap_drop:
      - ALL
    container_name: venstar2mqtt
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      LOG_LEVEL: INFO
      LOGGING_NAME: venstar2mqtt
      MQTT_HOST: ""
      MQTT_PASS: ""
      MQTT_RETAIN: "true"
      MQTT_USER: ""
      TOPIC_PREFIX: /venstar
      TZ: Etc/UTC
      VENSTAR_HOST: ""
      VENSTAR_QUERY_INTERVAL: "15"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/venstar2mqtt:423f9bd613619e92e4799135cf080c1de05d13dc
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/venstar2mqtt/config
        target: /config
        read_only: false
```
