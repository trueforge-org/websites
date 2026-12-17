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
name: americasarmy-pg
services:
  americasarmy-pg:
    cap_drop:
      - ALL
    container_name: americasarmy-pg
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GAME_PARAMS: -port=7778 -SAP=8778 -SQP=27015 -aauregion=1 -log=Server.log
      PASSWRD: ""
      SRV_NAME: Army Docker
      STEAM_APP_VALIDATE: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/americasarmy-pg:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8778
        published: "8778"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7778
        published: "7778"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/americasarmy-pg/config
        target: /config
        read_only: false
```
