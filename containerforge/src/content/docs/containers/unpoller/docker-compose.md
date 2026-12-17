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
name: unpoller
services:
  unpoller:
    cap_drop:
      - ALL
    container_name: unpoller
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      UP_PROMETHEUS_DISABLE: "false"
      UP_UNIFI_DEFAULT_PASS: ""
      UP_UNIFI_DEFAULT_URL: ""
      UP_UNIFI_DEFAULT_USER: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/unpoller:5.12.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9130
        published: "9130"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/unpoller/config
        target: /config
        read_only: false
```
