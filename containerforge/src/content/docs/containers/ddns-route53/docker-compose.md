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
name: ddns-route53
services:
  ddns-route53:
    cap_drop:
      - ALL
    container_name: ddns-route53
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DDNSR53_CREDENTIALS_ACCESSKEYID: ""
      DDNSR53_CREDENTIALS_SECRETACCESSKEY: ""
      DDNSR53_HOSTEDZONES_0_ID: ""
      DDNSR53_HOSTEDZONES_0_RECORDS_0_NAME: ""
      DDNSR53_HOSTEDZONES_0_RECORDS_0_TTL: "300"
      DDNSR53_HOSTEDZONES_0_RECORDS_0_TYPE: A
      LOG_LEVEL: info
      SCHEDULE: '*/30 * * * *'
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ddns-route53:3.0.0
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ddns-route53/config
        target: /config
        read_only: false
```
