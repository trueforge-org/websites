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
name: docker-hub-rss
services:
  docker-hub-rss:
    cap_drop:
      - ALL
    container_name: docker-hub-rss
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FLUENTD_HOST: ""
      FLUENTD_TAGS: ""
      PORT: "3000"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/docker-hub-rss:23c6d2db08ac4fb44f7204cadd56faa24bf5b51a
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
        source: /mnt/tank/apps/docker-hub-rss/config
        target: /config
        read_only: false
```
