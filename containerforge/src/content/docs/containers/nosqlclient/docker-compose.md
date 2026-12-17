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
name: nosqlclient
services:
  mongodb:
    cap_drop:
      - ALL
    container_name: mongodb
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MONGODB_DATABASE: MYMONGODBDB
      MONGODB_PASSWORD: 8035690f701685de4d758b9cfbb077f9WORD
      MONGODB_ROOT_PASSWORD: f00a938bd9663f8d26955d06eaaa090dWORD
      MONGODB_USERNAME: MYMONGODBUSER
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/mongodb:9.0.4
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 27017
        published: "27017"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/mongodb/config
        target: /config
        read_only: false
  nosqlclient:
    cap_drop:
      - ALL
    container_name: nosqlclient
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      MONGO_ADDRESSES: 127.0.0.1:27017
      MONGO_DATABASE: meteor
      MONGO_OPT_PARAMS: ""
      MONGO_PASSWORD: ""
      MONGO_SCHEME: mongodb
      MONGO_TLS: ""
      MONGO_URL: ""
      MONGO_USERNAME: ""
      MONGOCLIENT_DEFAULT_CONNECTION_URL: ""
      PORT: "3000"
      ROOT_URL: http://localhost
      STARTUP_DELAY: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/nosqlclient:4.0.1
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 3000
        published: "3000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/nosqlclient/config
        target: /config
        read_only: false
```
