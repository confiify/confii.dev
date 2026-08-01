---
title: Configuration sources
description: Load and order Confii configuration sources.
---

# Configuration sources

A source produces one configuration layer and a stable source identity. Confii Go supports files, environment variables, HTTP, Git, cloud services, defaults, and custom loader interfaces.

```yaml
# .confii.yaml
sources:
  - type: environment_files
    search_paths: [config]
    default_file: default.yaml
    environment_file: "{environment}.yaml"
  - type: environment
    prefix: MYAPP
```

Source order is precedence order: later layers override earlier ones according to the selected merge strategy. Inspect the plan before deployment:

```bash
APP_ENV=production confii plan
```

Explicit code options take priority over self-configuration, which takes priority over built-in defaults.

Required sources fail the candidate when unavailable or malformed. Runtime work happens on a private candidate so active readers keep the last complete snapshot.

Do not put credentials in a loader's source name or URL. Prefer provider credential chains, restrict file and HTTP sources to trusted locations, set context deadlines, and use `confii connections test` for deployment preflight.
