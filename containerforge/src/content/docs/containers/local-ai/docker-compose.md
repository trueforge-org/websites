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
