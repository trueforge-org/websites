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
name: goaccess-npm-logs
services:
  goaccess-npm-logs:
    cap_drop:
      - ALL
    container_name: goaccess-npm-logs
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GOACCESS_LOG_DIR: /opt/log
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/goaccess-npm-logs:1.9.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7880
        published: "7880"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/goaccess-npm-logs/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/goaccess-npm-logs/log
        target: /opt/log
        read_only: false
```
