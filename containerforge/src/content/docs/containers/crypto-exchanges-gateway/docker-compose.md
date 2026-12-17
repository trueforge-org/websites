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
name: crypto-exchanges-gateway
services:
  crypto-exchanges-gateway:
    cap_drop:
      - ALL
    container_name: crypto-exchanges-gateway
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      cfg.auth.apikey: ""
      cfg.fxConverter.enabled: "1"
      cfg.listen.externalEndpoint: ""
      cfg.listenWs.externalEndpoint: ""
      cfg.marketCap.enabled: "1"
      cfg.pushover.token: ""
      cfg.pushover.user: ""
      cfg.sessions.maxDuration: "0"
      cfg.sessions.maxSubscriptions: "0"
      cfg.tickerMonitor.enabled: "1"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/crypto-exchanges-gateway:1.13.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8000
        published: "8000"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8001
        published: "8001"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/crypto-exchanges-gateway/config
        target: /config
        read_only: false
```
