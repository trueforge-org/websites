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
name: lyrion-music-server
services:
  lyrion-music-server:
    cap_drop:
      - ALL
    container_name: lyrion-music-server
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      HTTP_PORT: "9000"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/lyrion-music-server:9.2.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3483
        published: "3483"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3483
        published: "3483"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9000
        published: "9000"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9090
        published: "9090"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/lyrion-music-server/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/lyrion-music-server/music
        target: /music
        read_only: false
      - type: bind
        source: /mnt/tank/apps/lyrion-music-server/playlist
        target: /playlist
        read_only: false
```
