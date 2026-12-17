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
name: kubelet-csr-approver
services:
  kubelet-csr-approver:
    cap_drop:
      - ALL
    container_name: kubelet-csr-approver
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      ALLOWED_DNS_NAMES: "1"
      BYPASS_DNS_RESOLUTION: "false"
      BYPASS_HOSTNAME_CHECK: "false"
      HEALTH_PROBE_BIND_ADDRESS: :8081
      IGNORE_NON_SYSTEM_NODE: "false"
      LEADER_ELECTION: "false"
      LEVEL: "0"
      MAX_EXPIRATION_SEC: "31708800"
      METRICS_BIND_ADDRESS: :8080
      PROVIDER_IP_PREFIXES: 0.0.0.0/0,::/0
      PROVIDER_REGEX: .*
      SKIP_DENY_STEP: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/kubelet-csr-approver:v1.2.16
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8081
        published: "8081"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/kubelet-csr-approver/config
        target: /config
        read_only: false
```
