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
    image: ghcr.io/trueforge-org/whisper-asr-webservice:1.11.0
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
