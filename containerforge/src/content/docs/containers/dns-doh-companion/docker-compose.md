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
name: dns-doh-companion
services:
  dns-doh-companion:
    cap_drop:
      - ALL
    container_name: dns-doh-companion
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DOH_UPSTREAMS: https://1.1.1.1/dns-query https://1.0.0.1/dns-query
      TUNNEL_DNS_ADDRESS: 0.0.0.0
      TUNNEL_DNS_PORT: "5053"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dns-doh-companion:2026.1.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5053
        published: "5053"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5053
        published: "5053"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dns-doh-companion/config
        target: /config
        read_only: false
```
