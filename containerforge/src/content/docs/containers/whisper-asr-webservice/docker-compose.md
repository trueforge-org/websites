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
name: whisper-asr-webservice
services:
  whisper-asr-webservice:
    cap_drop:
      - ALL
    container_name: whisper-asr-webservice
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ASR_DEVICE: ""
      ASR_ENGINE: openai_whisper
      ASR_MODEL: base
      ASR_MODEL_PATH: /config/cache/whisper
      HF_TOKEN: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/whisper-asr-webservice:2.0.1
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
        source: /mnt/tank/apps/whisper-asr-webservice/config
        target: /config
        read_only: false
```
