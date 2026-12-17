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
name: quake3
services:
  quake3:
    cap_drop:
      - ALL
    container_name: quake3
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_PARAMS: +set sv_punkbuster 0 +set fs_game osp +set com_hunkMegs 32
      Q3_MAP: q3dm0
      Q3_PORT: "27960"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/quake3:1.36
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27960
        published: "27960"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/quake3/config
        target: /config
        read_only: false
```
