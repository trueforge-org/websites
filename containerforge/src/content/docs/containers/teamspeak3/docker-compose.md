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
name: teamspeak3
services:
  teamspeak3:
    cap_drop:
      - ALL
    container_name: teamspeak3
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TS3SERVER_DB_CLIENTKEEPDAYS: "30"
      TS3SERVER_DEFAULT_VOICE_PORT: "9987"
      TS3SERVER_FILETRANSFER_PORT: "30033"
      TS3SERVER_LICENSE: ""
      TS3SERVER_LOG_QUERY_COMMANDS: "0"
      TS3SERVER_QUERY_PORT: "10011"
      TS3SERVER_QUERY_PROTOCOLS: raw
      TS3SERVER_QUERY_TIMEOUT: "300"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/teamspeak3:3.13.9
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9987
        published: "9987"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 10011
        published: "10011"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 30033
        published: "30033"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/teamspeak3/config
        target: /config
        read_only: false
```
