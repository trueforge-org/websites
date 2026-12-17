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
name: reaparr
services:
  reaparr:
    cap_drop:
      - ALL
    container_name: reaparr
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DOTNET_URLS: http://+:7000
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/reaparr:0.40.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7000
        published: "7000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/reaparr/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/reaparr/Downloads
        target: /Downloads
        read_only: false
      - type: bind
        source: /mnt/tank/apps/reaparr/Movies
        target: /Movies
        read_only: false
      - type: bind
        source: /mnt/tank/apps/reaparr/TvShows
        target: /TvShows
        read_only: false
```
