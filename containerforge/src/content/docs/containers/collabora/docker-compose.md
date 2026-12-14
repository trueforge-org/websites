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
name: collabora
services:
  collabora:
    cap_drop:
      - ALL
    container_name: collabora
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      aliasgroup1: ""
      dictionaries: de_DE en_GB en_US es_ES fr_FR it nl pt_BR pt_PT ru
      extra_params: ""
      password: ""
      server_name: ""
      username: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/collabora:26.04.6.2.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 9980
        published: "9980"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/collabora/config
        target: /config
        read_only: false
```
