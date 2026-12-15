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
name: local-ai
services:
  local-ai:
    cap_drop:
      - ALL
    container_name: local-ai
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      HF_TOKEN: ""
      LOCALAI_ADDRESS: 0.0.0.0:8080
      LOCALAI_BACKENDS_PATH: /config/backends
      LOCALAI_CONFIG_DIR: /config/configuration
      LOCALAI_DATA_PATH: /config/data
      LOCALAI_DOWNLOAD_STAGING_PATH: /config/downloading
      LOCALAI_GENERATED_CONTENT_PATH: /config/generated
      LOCALAI_MODELS_PATH: /config/models
      LOCALAI_PRELOAD_MODELS: ""
      LOCALAI_UPLOAD_PATH: /tmp/upload
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/local-ai:5.2.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/local-ai/config
        target: /config
        read_only: false
```
