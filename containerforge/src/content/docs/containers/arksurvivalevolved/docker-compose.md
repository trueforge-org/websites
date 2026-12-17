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
name: arksurvivalevolved
services:
  arksurvivalevolved:
    cap_drop:
      - ALL
    container_name: arksurvivalevolved
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      am_ark_AltSaveDirectoryName: SavedArks
      am_ark_GameModIds: ""
      am_ark_MaxPlayers: "70"
      am_ark_Port: "7777"
      am_ark_QueryPort: "27015"
      am_ark_RCONPort: "27020"
      am_ark_ServerAdminPassword: ""
      am_ark_SessionName: ARK Server
      am_arkAutoUpdateOnStart: "false"
      am_serverMap: TheIsland
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/arksurvivalevolved:1.6.69
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7777
        published: "7777"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7778
        published: "7778"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27020
        published: "27020"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/arksurvivalevolved/config
        target: /config
        read_only: false
```
