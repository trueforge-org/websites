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
name: phpldapadmin
services:
  phpldapadmin:
    cap_drop:
      - ALL
    container_name: phpldapadmin
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      APP_KEY: ""
      APP_TIMEZONE: UTC
      CACHE_DRIVER: file
      LDAP_CACHE: "false"
      LDAP_HOST: ""
      LDAP_PASSWORD: ""
      LDAP_USERNAME: ""
      SESSION_DRIVER: file
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/phpldapadmin:2.3.13
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/phpldapadmin/config
        target: /config
        read_only: false
```
