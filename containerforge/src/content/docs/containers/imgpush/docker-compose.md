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
name: imgpush
services:
  imgpush:
    cap_drop:
      - ALL
    container_name: imgpush
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ALLOW_REMOVE_BG: ""
      ALLOW_VIDEO: ""
      ALLOWED_ORIGINS: '[''*'']'
      API_KEY: ""
      CACHE_DIR: /config/cache/
      HIDE_UPLOAD_FORM: ""
      IMAGES_DIR: /config/images/
      LOCAL_CACHE_DIR: /tmp/local_cache/
      LOCAL_CACHE_MAX_SIZE_MB: ""
      MAX_API_KEY_ATTEMPTS_PER_MINUTE: ""
      MAX_SIZE_MB: "16"
      MAX_UPLOADS_PER_DAY: ""
      MAX_UPLOADS_PER_HOUR: ""
      MAX_UPLOADS_PER_MINUTE: ""
      MAX_VIDEO_DURATION: ""
      NAME_STRATEGY: ""
      NUDE_FILTER_MAX_FRAMES: ""
      NUDE_FILTER_MAX_THRESHOLD: ""
      NUDE_FILTER_VIDEO_INTERVAL: ""
      OUTPUT_TYPE: ""
      REQUIRE_API_KEY_FOR_DELETE: ""
      REQUIRE_API_KEY_FOR_UPLOAD: "False"
      S3_ACCESS_KEY_ID: ""
      S3_BUCKET_NAME: ""
      S3_CACHE_PREFIX: ""
      S3_ENDPOINT_URL: ""
      S3_IMAGES_PREFIX: ""
      S3_REGION: ""
      S3_SECRET_ACCESS_KEY: ""
      STORAGE_BACKEND: local
      TZ: Etc/UTC
      VALID_SIZES: ""
      WORKERS: "2"
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/imgpush:9a44956c12da164d6198dfd932830e7a5a4c4adf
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
        source: /mnt/tank/apps/imgpush/config
        target: /config
        read_only: false
```
