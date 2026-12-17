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
name: flexo
services:
  flexo:
    cap_drop:
      - ALL
    container_name: flexo
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      FLEXO_CACHE_DIRECTORY: /config/cache/pkg
      FLEXO_LISTEN_IP_ADDRESS: 0.0.0.0
      FLEXO_MIRROR_SELECTION_METHOD: auto
      FLEXO_MIRRORLIST_FALLBACK_FILE: /config/cache/state/mirrorlist
      FLEXO_MIRRORLIST_LATENCY_TEST_RESULTS_FILE: /config/cache/state/latency_test_results.json
      FLEXO_MIRRORS_AUTO_ALLOWED_COUNTRIES: ""
      FLEXO_MIRRORS_AUTO_HTTPS_REQUIRED: "true"
      FLEXO_MIRRORS_AUTO_IPV4: "true"
      FLEXO_MIRRORS_AUTO_IPV6: "false"
      FLEXO_MIRRORS_AUTO_MAX_SCORE: "2.5"
      FLEXO_MIRRORS_AUTO_MIRRORS_RANDOM_OR_SORT: sort
      FLEXO_MIRRORS_AUTO_NUM_MIRRORS: "8"
      FLEXO_MIRRORS_AUTO_TIMEOUT: "350"
      FLEXO_MIRRORS_PREDEFINED: '[]'
      FLEXO_NUM_VERSIONS_RETAIN: "3"
      FLEXO_PORT: "7878"
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/flexo:1.6.14
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 7878
        published: "7878"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/flexo/config
        target: /config
        read_only: false
```
