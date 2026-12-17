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
name: smtp-relay
services:
  smtp-relay:
    cap_drop:
      - ALL
    container_name: smtp-relay
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      BIND_IP: 0.0.0.0
      BIND_IP6: ::0
      DISABLE_IPV6: "true"
      MAILNAME: ""
      NET_DEV: eth0
      OTHER_HOSTNAMES: ""
      PORT: "2525"
      RELAY_DOMAINS: ""
      RELAY_NETWORKS: ""
      SMARTHOST_ADDRESS: ""
      SMARTHOST_ALIASES: ""
      SMARTHOST_PASSWORD: ""
      SMARTHOST_PORT: "25"
      SMARTHOST_USER: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/smtp-relay:4.99.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 2525
        published: "2525"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/smtp-relay/config
        target: /config
        read_only: false
```
