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
name: slskd
services:
  slskd:
    cap_drop:
      - ALL
    container_name: slskd
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SLSKD_DOWNLOADS_DIR: /config/downloads
      SLSKD_HTTP_PORT: "5030"
      SLSKD_HTTPS_PORT: "5031"
      SLSKD_INCOMPLETE_DIR: /config/incomplete
      SLSKD_SHARED_DIR: ""
      SLSKD_SLSK_LISTEN_PORT: "50300"
      SLSKD_SLSK_PASSWORD: PLACEHOLDER-change-me
      SLSKD_SLSK_USERNAME: placeholder-user
      SLSKD_UMASK: "0022"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/slskd:0.26.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5030
        published: "5030"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5031
        published: "5031"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 50300
        published: "50300"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/slskd/config
        target: /config
        read_only: false
```
