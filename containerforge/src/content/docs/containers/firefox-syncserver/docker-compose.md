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
name: firefox-syncserver
services:
  firefox-syncserver:
    cap_drop:
      - ALL
    container_name: firefox-syncserver
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FF_SYNCSERVER_ACCESSLOG: "false"
      FF_SYNCSERVER_ALLOW_NEW_USERS: "true"
      FF_SYNCSERVER_FORCE_WSGI_ENVIRON: "false"
      FF_SYNCSERVER_FORWARDED_ALLOW_IPS: ""
      FF_SYNCSERVER_LOGLEVEL: info
      FF_SYNCSERVER_PUBLIC_URL: http://localhost:5000/
      FF_SYNCSERVER_SECRET: ""
      FF_SYNCSERVER_SQLURI: sqlite:////config/syncserver.db
      TZ: UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/firefox-syncserver:1.8.0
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
        source: /mnt/tank/apps/firefox-syncserver/config
        target: /config
        read_only: false
```
