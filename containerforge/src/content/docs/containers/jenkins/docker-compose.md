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
name: jenkins
services:
  jenkins:
    cap_drop:
      - ALL
    container_name: jenkins
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      JAVA_OPTS: ""
      JENKINS_HOME: /config
      JENKINS_SLAVE_AGENT_PORT: "50000"
      JENKINS_UC: https://updates.jenkins.io
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/jenkins:2.544
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8080
        published: "8080"
        protocol: tcp
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 50000
        published: "50000"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/jenkins/config
        target: /config
        read_only: false
```
