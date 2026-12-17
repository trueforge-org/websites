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
name: actions-runner
services:
  actions-runner:
    cap_drop:
      - ALL
    container_name: actions-runner
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      RUNNER_DIND: auto
      RUNNER_DISABLE_UPDATE: "false"
      RUNNER_EPHEMERAL: "false"
      RUNNER_GROUP: ""
      RUNNER_LABELS: ""
      RUNNER_NAME: ""
      RUNNER_REMOVE_ON_EXIT: "false"
      RUNNER_REPOSITORY_URL: ""
      RUNNER_TOKEN: ""
      RUNNER_WORKDIR: /tmp/runner/work
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/actions-runner:2.339.1
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/actions-runner/config
        target: /config
        read_only: false
```
