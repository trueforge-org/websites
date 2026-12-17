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
name: telethon-downloader
services:
  telethon-downloader:
    cap_drop:
      - ALL
    container_name: telethon-downloader
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      DOWNLOAD_PATH_TORRENTS: /watch
      PATH_CONFIG: /config/
      PROGRESS_STATUS_SHOW: "10"
      QBT_HOST: ""
      QBT_PASSWORD: ""
      QBT_PORT: "8080"
      QBT_USERNAME: ""
      TG_API_HASH: ""
      TG_API_ID: ""
      TG_AUTHORIZED_USER_ID: ""
      TG_BOT_TOKEN: ""
      TG_DOWNLOAD_PATH: /download
      TG_MAX_PARALLEL: "4"
      TG_PROGRESS_DOWNLOAD: "True"
      TORRENT_MODE: watch
      TZ: Etc/UTC
      YOUTUBE_AUDIO_FOLDER: /download/youtube/audios
      YOUTUBE_DEFAULT_DOWNLOAD: video
      YOUTUBE_FORMAT_AUDIO: bestaudio/best
      YOUTUBE_FORMAT_VIDEO: bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best
      YOUTUBE_TIMEOUT_OPTION: "5"
      YOUTUBE_VIDEO_FOLDER: /download/youtube/videos
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/telethon-downloader:4.0.15
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/telethon-downloader/config
        target: /config
        read_only: false
      - type: bind
        source: /mnt/tank/apps/telethon-downloader/download
        target: /download
        read_only: false
      - type: bind
        source: /mnt/tank/apps/telethon-downloader/watch
        target: /watch
        read_only: false
#   qbittorrent:
#     cap_drop:
#       - ALL
#     container_name: qbittorrent
#     deploy:
#       resources:
#         limits:
#           cpus: 4
#           memory: "4294967296"
#     environment:
#       QBT_WEBUI_PORT: "8080"
#       TZ: Etc/UTC
#       UMASK: "002"
#     group_add:
#       - "568"
#     image: ghcr.io/trueforge-org/qbittorrent:5.3.1
#     ports:
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 6881
#         published: "6881"
#         protocol: tcp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 6881
#         published: "6881"
#         protocol: udp
#       - mode: ingress
#         host_ip: 127.0.0.1
#         target: 8080
#         published: "8080"
#         protocol: tcp
#     restart: unless-stopped
#     shm_size: "268435456"
#     volumes:
#       - type: bind
#         source: /mnt/tank/apps/qbittorrent/config
#         target: /config
```
