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
name: omada-controller
services:
  omada-controller:
    cap_drop:
      - ALL
    container_name: omada-controller
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      JAVA_MAX_HEAP_SIZE: "1024"
      JAVA_MIN_HEAP_SIZE: "128"
      MANAGE_HTTP_PORT: "8088"
      MANAGE_HTTPS_PORT: "8043"
      PORTAL_HTTP_PORT: "8088"
      PORTAL_HTTPS_PORT: "8843"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/omada-controller:6.3.0.112
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8043
        published: "8043"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8088
        published: "8088"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8843
        published: "8843"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8044
        published: "8044"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29811
        published: "29811"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29812
        published: "29812"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29813
        published: "29813"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29814
        published: "29814"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29815
        published: "29815"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29816
        published: "29816"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29817
        published: "29817"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 19810
        published: "19810"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27001
        published: "27001"
        protocol: udp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 29810
        published: "29810"
        protocol: udp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/omada-controller/config
        target: /config
        read_only: false
```
