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
name: tt-rss
services:
  postgresql:
    cap_drop:
      - ALL
    container_name: postgresql
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      POSTGRES_DB: tt-rss
      POSTGRES_PASSWORD: 30c9b5172411bdf7192971474758e560WORD
      POSTGRES_USER: tt-rss
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/postgresql:18.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 5432
        published: "5432"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/postgresql/config
        target: /config
        read_only: false
  tt-rss:
    cap_drop:
      - ALL
    container_name: tt-rss
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ADMIN_USER_PASS: ""
      TTRSS_DB_HOST: postgresql
      TTRSS_DB_NAME: tt-rss
      TTRSS_DB_PASS: ""
      TTRSS_DB_PORT: "5432"
      TTRSS_DB_USER: tt-rss
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/tt-rss:03628f0aa3c4a86e960ddd61b5ba372cd3a27b50
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9000
        published: "9000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/tt-rss/config
        target: /config
        read_only: false
```
