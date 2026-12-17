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
name: sshwifty
services:
  sshwifty:
    cap_drop:
      - ALL
    container_name: sshwifty
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      SSHWIFTY_ALLOWEDORIGINS: ""
      SSHWIFTY_CONFIG: ""
      SSHWIFTY_DIALTIMEOUT: "10"
      SSHWIFTY_DOCKER_TLSCERT: ""
      SSHWIFTY_DOCKER_TLSCERTKEY: ""
      SSHWIFTY_HEARTBEATTIMEOUT: ""
      SSHWIFTY_HOOK_BEFORE_CONNECTING: ""
      SSHWIFTY_HOOKTIMEOUT: "30"
      SSHWIFTY_HOSTNAME: ""
      SSHWIFTY_INITIALTIMEOUT: ""
      SSHWIFTY_LISTENINTERFACE: 0.0.0.0
      SSHWIFTY_LISTENPORT: "8182"
      SSHWIFTY_ONLYALLOWPRESETREMOTES: ""
      SSHWIFTY_PINNEDSSHHOSTFINGERPRINTS: ""
      SSHWIFTY_PRESETS: ""
      SSHWIFTY_READDELAY: ""
      SSHWIFTY_READTIMEOUT: ""
      SSHWIFTY_SERVERMESSAGE: ""
      SSHWIFTY_SHAREDKEY: ""
      SSHWIFTY_SOCKS5: ""
      SSHWIFTY_SOCKS5_PASSWORD: ""
      SSHWIFTY_SOCKS5_USER: ""
      SSHWIFTY_TLSCERTIFICATEFILE: ""
      SSHWIFTY_TLSCERTIFICATEKEYFILE: ""
      SSHWIFTY_WRITEELAY: ""
      SSHWIFTY_WRITETIMEOUT: ""
      TZ: Etc/UTC
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/sshwifty:0.4.13-beta-release
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 8182
        published: "8182"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/sshwifty/config
        target: /config
        read_only: false
```
