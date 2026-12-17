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
name: slack-invite
services:
  slack-invite:
    cap_drop:
      - ALL
    container_name: slack-invite
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      COMMUNITY_NAME: YOUR-TEAM-NAME
      INVITE_TOKEN: ""
      LOCALE: en
      PORT: "7879"
      SLACK_TOKEN: YOUR-ACCESS-TOKEN
      SLACK_URL: YOUR-TEAM.slack.com
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/slack-invite:5f3a5f26499974c94e83f2b6f4c5db843f3e278b
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7879
        published: "7879"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/slack-invite/config
        target: /config
        read_only: false
```
