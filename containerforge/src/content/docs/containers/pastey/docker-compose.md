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
name: pastey
services:
  pastey:
    cap_drop:
      - ALL
    container_name: pastey
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      PASTEY_BEHIND_PROXY: "False"
      PASTEY_BLACKLIST_CIDR: ""
      PASTEY_DATA_DIRECTORY: /config/data
      PASTEY_DEFAULT_THEME: Light
      PASTEY_FORCE_HTTPS_LINKS: "False"
      PASTEY_FORCE_SHOW_RECENT: "False"
      PASTEY_LISTEN_ADDRESS: 0.0.0.0
      PASTEY_LISTEN_PORT: "5000"
      PASTEY_MINIMUM_URL_LENGTH: "5"
      PASTEY_OVERRIDE_DOMAIN: ""
      PASTEY_PURGE_INTERVAL: "3600"
      PASTEY_RATE_LIMIT: 5/hour
      PASTEY_RECENT_PASTES: "10"
      PASTEY_RESTRICT_PASTING: "False"
      PASTEY_SHOW_CLI_BUTTON: "True"
      PASTEY_USE_WHITELIST: "True"
      PASTEY_WHITELIST_CIDR: 127.0.0.1/32,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/pastey:0.5.1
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
        source: /mnt/tank/apps/pastey/config
        target: /config
        read_only: false
```
