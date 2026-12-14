---
title: Docker-Compose
---

:::warning

These settings are best-effort and will likely require additional work to implement

:::

Every docker-container we build, can be easily loaded using a docker-compose file.

Please note that any dependencies need to be manually connected (primarily their database names, usernames and passwords.
Any optional dependancies or env-vars are commented out.

Please do check the application source for installation instructions and any env-vars and ports that are not managed/created by us.

Source: [{{ SOURCE }}]({{ SOURCE }})

## docker-compose.yaml

```yaml
name: gokapi
services:
  gokapi:
    cap_drop:
      - ALL
    container_name: gokapi
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      GOKAPI_CHUNK_SIZE_MB: "45"
      GOKAPI_CONFIG_DIR: /config/config
      GOKAPI_DATA_DIR: /config/data
      GOKAPI_LOG_STDOUT: "true"
      GOKAPI_MAX_FILESIZE: "102400"
      GOKAPI_MAX_MEMORY_UPLOAD: "50"
      GOKAPI_MAX_PARALLEL_UPLOADS: "3"
      GOKAPI_PORT: "53842"
      GOKAPI_TRUSTED_PROXIES: 127.0.0.1
      GOKAPI_USE_CLOUDFLARE: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/gokapi:2.2.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 53842
        published: "53842"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/gokapi/config
        target: /config
        read_only: false
```
