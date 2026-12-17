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
name: lastoasis
services:
  lastoasis:
    cap_drop:
      - ALL
    container_name: lastoasis
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BACKENDAPIURLOVERRIDE: backend.last-oasis.com
      CUSTOMER_KEY: ""
      GAME_ID: "920720"
      GAME_PARAMS: -port=5555 -QueryPort=27015 -NoLiveServer -EnableCheats
      IDENTIFIER: dockeroasis_1
      PROVIDER_KEY: ""
      SLOTS: "20"
      TZ: Etc/UTC
      VALIDATE: "false"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/lastoasis:20180105-5build1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5555
        published: "5555"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27015
        published: "27015"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/lastoasis/config
        target: /config
        read_only: false
```
