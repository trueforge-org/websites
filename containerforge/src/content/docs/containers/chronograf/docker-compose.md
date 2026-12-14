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
name: chronograf
services:
  chronograf:
    cap_drop:
      - ALL
    container_name: chronograf
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BASE_PATH: ""
      BOLT_PATH: /config/chronograf-v1.db
      CANNED_PATH: /usr/share/chronograf/canned
      CUSTOM_AUTO_REFRESH: ""
      HOST: 0.0.0.0
      INFLUXDB_URL: ""
      KAPACITOR_URL: ""
      LOG_LEVEL: info
      PORT: "8888"
      REPORTING_DISABLED: "true"
      RESOURCES_PATH: /usr/share/chronograf/resources
      TLS_CERTIFICATE: ""
      TLS_PRIVATE_KEY: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/chronograf:1.11.9
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8888
        published: "8888"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/chronograf/config
        target: /config
        read_only: false
```
