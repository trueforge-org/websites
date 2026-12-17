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
name: ffmpeg-mkvdts2ac3
services:
  ffmpeg-mkvdts2ac3:
    cap_drop:
      - ALL
    container_name: ffmpeg-mkvdts2ac3
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      mkvdts2ac3_params: ""
      output_format: mkv
      parameters: ""
      script: mkvdts2ac3.sh
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/ffmpeg-mkvdts2ac3:8.0.1
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/ffmpeg-mkvdts2ac3/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/ffmpeg-mkvdts2ac3/watch
        target: /watch
        read_only: false
      - type: bind
        source: /mnt/tank/apps/ffmpeg-mkvdts2ac3/output
        target: /output
        read_only: false
      - type: bind
        source: /mnt/tank/apps/ffmpeg-mkvdts2ac3/copy
        target: /copy
        read_only: false
```
