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
name: traefik-forward-auth
services:
  traefik-forward-auth:
    cap_drop:
      - ALL
    container_name: traefik-forward-auth
    privileged: false
    deploy:
      resources:
        limits:
          cpus: 4
          memory: 4G
    environment:
      AUTH_HOST: ""
      CONFIG: ""
      COOKIE_DOMAIN: ""
      COOKIE_NAME: _forward_auth
      CSRF_COOKIE_NAME: _forward_auth_csrf
      DEFAULT_ACTION: auth
      DEFAULT_PROVIDER: google
      DOMAIN: ""
      INSECURE_COOKIE: "false"
      LIFETIME: "43200"
      LOG_FORMAT: text
      LOG_LEVEL: warn
      LOGOUT_REDIRECT: ""
      MATCH_WHITELIST_OR_DOMAIN: "false"
      PORT: "4181"
      PROVIDERS_GENERIC_OAUTH_AUTH_URL: ""
      PROVIDERS_GENERIC_OAUTH_CLIENT_ID: ""
      PROVIDERS_GENERIC_OAUTH_CLIENT_SECRET: ""
      PROVIDERS_GENERIC_OAUTH_RESOURCE: ""
      PROVIDERS_GENERIC_OAUTH_SCOPE: ""
      PROVIDERS_GENERIC_OAUTH_TOKEN_STYLE: ""
      PROVIDERS_GENERIC_OAUTH_TOKEN_URL: ""
      PROVIDERS_GENERIC_OAUTH_USER_URL: ""
      PROVIDERS_GOOGLE_CLIENT_ID: ""
      PROVIDERS_GOOGLE_CLIENT_SECRET: ""
      PROVIDERS_GOOGLE_PROMPT: ""
      PROVIDERS_OIDC_CLIENT_ID: ""
      PROVIDERS_OIDC_CLIENT_SECRET: ""
      PROVIDERS_OIDC_ISSUER_URL: ""
      PROVIDERS_OIDC_RESOURCE: ""
      SECRET: ""
      TZ: Etc/UTC
      URL_PATH: /_oauth
      WHITELIST: ""
    group_add:
      - "568"
    image: ghcr.io/trueforge-org/traefik-forward-auth:2.3.0
    ports:
      - mode: ingress
        # host_ip: 127.0.0.1
        target: 4181
        published: "4181"
        protocol: tcp
    restart: unless-stopped
    shm_size: 256M
    volumes:
      - type: bind
        source: /mnt/tank/apps/traefik-forward-auth/config
        target: /config
        read_only: false
```
