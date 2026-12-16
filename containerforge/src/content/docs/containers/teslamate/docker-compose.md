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
name: teslamate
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
  postgresql:
    cap_drop:
      - ALL
    container_name: postgresql
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      POSTGRES_DB: teslamate
      POSTGRES_PASSWORD: 69955b94861eb1149ff5d84bc573d9d0WORD
      POSTGRES_USER: teslamate
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/postgresql:18.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5432
        published: "5432"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/postgresql/config
        target: /config
        read_only: false
  teslamate:
    cap_drop:
      - ALL
    container_name: teslamate
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CHECK_ORIGIN: "false"
      DATABASE_HOST: postgresql
      DATABASE_NAME: teslamate
      DATABASE_PASS: 69955b94861eb1149ff5d84bc573d9d0WORD
      DATABASE_PORT: "5432"
      DATABASE_USER: teslamate
      DISABLE_MQTT: "false"
      ENCRYPTION_KEY: ""
      MQTT_HOST: mosquitto
      MQTT_PORT: "1883"
      PORT: "4000"
      TZ: Etc/UTC
      VIRTUAL_HOST: localhost
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/teslamate:4.5.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4000
        published: "4000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/teslamate/config
        target: /config
        read_only: false
```
