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
name: fleet
services:
  fleet:
    cap_drop:
      - ALL
    container_name: fleet
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      TZ: Etc/UTC
      fleet_admin_authentication_type: DATABASE
      fleet_admin_secret: ""
      fleet_app_port: "8080"
      fleet_database_driver: org.mariadb.jdbc.Driver
      fleet_database_password: changeme-fleet-db-password
      fleet_database_url: jdbc:mariadb://mariadb:3306/fleet
      fleet_database_username: fleet
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/fleet:2.3.3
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
        source: /mnt/tank/apps/fleet/config
        target: /config
        read_only: false
  mariadb:
    cap_drop:
      - ALL
    container_name: mariadb
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MARIADB_DATABASE: fleet
      MARIADB_PASSWORD: f120d9667dd2c34c155f8adb686fd074WORD
      MARIADB_ROOT_PASSWORD: 1c6bc4375a212c579e0bffb835696363WORD
      MARIADB_USER: fleet
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mariadb:11.8.6
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3306
        published: "3306"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mariadb/config
        target: /config
        read_only: false
```
