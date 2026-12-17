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
name: ipfs
services:
  ipfs:
    cap_drop:
      - ALL
    container_name: ipfs
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GOLOG_LOG_LEVEL: ""
      IPFS_PATH: /config/ipfs
      IPFS_PROFILE: ""
      IPFS_SWARM_KEY: ""
      IPFS_SWARM_KEY_FILE: ""
      IPFS_TELEMETRY: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ipfs:v0.43.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4001
        published: "4001"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4001
        published: "4001"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5001
        published: "5001"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ipfs/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/ipfs/data
        target: /data
        read_only: false
```
