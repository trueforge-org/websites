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
name: booksonic-air
services:
  booksonic-air:
    cap_drop:
      - ALL
    container_name: booksonic-air
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CONTEXT_PATH: ""
      JAVA_OPTS: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/booksonic-air:2201.1.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4040
        published: "4040"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/booksonic-air/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/booksonic-air/music
        target: /music
        read_only: false
      - type: bind
        source: /mnt/tank/apps/booksonic-air/playlists
        target: /playlists
        read_only: false
      - type: bind
        source: /mnt/tank/apps/booksonic-air/podcasts
        target: /podcasts
        read_only: false
```
