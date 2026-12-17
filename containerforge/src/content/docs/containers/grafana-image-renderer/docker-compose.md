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
name: grafana-image-renderer
services:
  grafana-image-renderer:
    cap_drop:
      - ALL
    container_name: grafana-image-renderer
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      AUTH_TOKEN: '-'
      BROWSER_FLAGS: --no-sandbox --disable-dev-shm-usage
      CHROME_BIN: /usr/local/bin/chromium
      SERVER_ADDR: :8081
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/grafana-image-renderer:5.12.15
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8081
        published: "8081"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/grafana-image-renderer/config
        target: /config
        read_only: false
```
