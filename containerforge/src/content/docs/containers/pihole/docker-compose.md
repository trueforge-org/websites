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
name: pihole
services:
  pihole:
    cap_drop:
      - ALL
    container_name: pihole
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FTLCONF_dns_listeningMode: ALL
      FTLCONF_misc_etc_dnsmasq_d: "false"
      FTLCONF_webserver_api_password: ""
      FTLCONF_webserver_port: "8080"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/pihole:2026.11.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 53
        published: "53"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 53
        published: "53"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/pihole/config
        target: /config
        read_only: false
```
