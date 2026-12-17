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
name: clipplex
services:
  clipplex:
    cap_drop:
      - ALL
    container_name: clipplex
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      PLEX_TOKEN: ""
      PLEX_URL: ""
      STREAMABLE_LOGIN: ""
      STREAMABLE_PASSWORD: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/clipplex:0.0.3
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5000
        published: "5000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/clipplex/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/clipplex/media
        target: /media
        read_only: false
#   plex:
#     cap_drop:
#       - ALL
#     container_name: plex
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       ADVERTISE_IP: ""
#       ALLOWED_NETWORKS: ""
#       NVIDIA_DRIVER_CAPABILITIES: compute,video,utility
#       PLEX_CLAIM: ""
#       TZ: Etc/UTC
#       UMASK: "002"
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/plex:1.43.6.11212-fa660d0cd
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 1900
#         published: "1900"
#         protocol: udp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 5353
#         published: "5353"
#         protocol: udp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 8324
#         published: "8324"
#         protocol: tcp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 32400
#         published: "32400"
#         protocol: tcp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 32410
#         published: "32410"
#         protocol: udp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 32412
#         published: "32412"
#         protocol: udp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 32413
#         published: "32413"
#         protocol: udp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 32414
#         published: "32414"
#         protocol: udp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 32469
#         published: "32469"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/plex/config
#         target: /config
```
