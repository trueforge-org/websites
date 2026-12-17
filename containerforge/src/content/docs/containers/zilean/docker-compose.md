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
name: zilean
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
      POSTGRES_DB: zilean
      POSTGRES_PASSWORD: 6cf608e1223e750ff9304fad8da2c9a8WORD
      POSTGRES_USER: zilean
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
  zilean:
    cap_drop:
      - ALL
    container_name: zilean
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      Zilean__ApiKey: ""
      Zilean__Database__ConnectionString: Host=postgresql;Database=zilean;Username=zilean;Password=6cf608e1223e750ff9304fad8da2c9a8WORD;Include Error Detail=true;Timeout=30;CommandTimeout=3600;
      Zilean__Dmm__EnableScraping: "true"
      Zilean__Dmm__ScrapeSchedule: 0 * * * *
      Zilean__EnableDashboard: "false"
      Zilean__Imdb__EnableImportMatching: "true"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/zilean:3.5.0
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/zilean/config
        target: /config
        read_only: false
```
