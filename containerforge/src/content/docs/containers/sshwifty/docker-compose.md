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
