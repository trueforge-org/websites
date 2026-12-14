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
name: ciao
services:
  ciao:
    cap_drop:
      - ALL
    container_name: ciao
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BASIC_AUTH_PASSWORD: ""
      BASIC_AUTH_USERNAME: ""
      CIAO_BASE_URL: ""
      CIAO_LOG_LEVEL: WARN
      PROMETHEUS_ENABLED: "false"
      SECRET_KEY_BASE: ""
      SMTP_ADDRESS: ""
      SMTP_PASSWORD: ""
      SMTP_PORT: ""
      SMTP_USERNAME: ""
      TIME_ZONE: UTC
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ciao:1.12.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ciao/config
        target: /config
        read_only: false
```
