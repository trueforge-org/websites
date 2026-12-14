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
name: speedtest-exporter
services:
  speedtest-exporter:
    cap_drop:
      - ALL
    container_name: speedtest-exporter
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SPEEDTEST_CACHE_FOR: "0"
      SPEEDTEST_PORT: "9798"
      SPEEDTEST_SERVER: ""
      SPEEDTEST_TIMEOUT: "90"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/speedtest-exporter:3.5.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9798
        published: "9798"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/speedtest-exporter/config
        target: /config
        read_only: false
```
