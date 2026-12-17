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
name: dell-idrac-fan-controller
services:
  dell-idrac-fan-controller:
    cap_drop:
      - ALL
    container_name: dell-idrac-fan-controller
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      CHECK_INTERVAL: "5"
      CPU_TEMPERATURE_SOURCE: auto
      CPU_TEMPERATURE_THRESHOLD: auto
      CPU_TEMPERATURE_THRESHOLD_TO_START_LINE_INTERPOLATION: "30"
      DISABLE_THIRD_PARTY_PCIE_CARD_DELL_DEFAULT_COOLING_RESPONSE: "false"
      FAN_SPEED: "5"
      IDRAC_HOST: local
      IDRAC_PASSWORD: ""
      IDRAC_USERNAME: ""
      KEEP_THIRD_PARTY_PCIE_CARD_COOLING_RESPONSE_STATE_ON_EXIT: "false"
      MAXIMUM_CONSECUTIVE_IPMI_FAILURES: ""
      MAXIMUM_IPMI_UNREACHABLE_DURATION: 60s
      MONITORING_ONLY_MODE: "false"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/dell-idrac-fan-controller:1.115
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/dell-idrac-fan-controller/config
        target: /config
        read_only: false
```
