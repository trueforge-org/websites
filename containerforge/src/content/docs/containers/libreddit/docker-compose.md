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
name: libreddit
services:
  libreddit:
    cap_drop:
      - ALL
    container_name: libreddit
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      LIBREDDIT_DEFAULT_AUTOPLAY_VIDEOS: ""
      LIBREDDIT_DEFAULT_COMMENT_SORT: ""
      LIBREDDIT_DEFAULT_FRONT_PAGE: ""
      LIBREDDIT_DEFAULT_HIDE_HLS_NOTIFICATION: ""
      LIBREDDIT_DEFAULT_LAYOUT: ""
      LIBREDDIT_DEFAULT_POST_SORT: ""
      LIBREDDIT_DEFAULT_SHOW_NSFW: ""
      LIBREDDIT_DEFAULT_THEME: ""
      LIBREDDIT_DEFAULT_USE_HLS: ""
      LIBREDDIT_DEFAULT_WIDE: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/libreddit:v0.30.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
```
