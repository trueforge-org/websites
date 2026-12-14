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
name: ipmi-tools
services:
  ipmi-tools:
    cap_drop:
      - ALL
    container_name: ipmi-tools
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_IPMI_HOST: ""
      APP_IPMI_PASS: ""
      APP_IPMI_USER: ""
      APP_LOG_LEVEL: INFO
      SECRET_KEY: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ipmi-tools:d1ea5f15163a5ca6a5e20d6ba5c9b2fea128b246
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5000
        published: "5000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ipmi-tools/config
        target: /config
        read_only: false
```
