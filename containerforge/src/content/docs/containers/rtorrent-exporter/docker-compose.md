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
name: rtorrent-exporter
services:
  rtorrent-exporter:
    cap_drop:
      - ALL
    container_name: rtorrent-exporter
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      RTORRENT_EXPORTER_RTORRENT_SCRAPE_URI: ""
      RTORRENT_EXPORTER_RTORRENT_TIMEOUT: 5s
      RTORRENT_EXPORTER_WEB_LISTEN_ADDRESS: :9135
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/rtorrent-exporter:1.3.2
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9135
        published: "9135"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
```
