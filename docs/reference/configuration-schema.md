---
title: Configuration schema
description: Reference the main Confii self-configuration concepts.
---

# Configuration schema

The project control plane is `.confii.yaml`, `.confii.json`, or `.confii.toml`. Use one family and format.

```yaml
default_environment: development
env_switcher: APP_ENV
env_prefix: MYAPP
environment_strategy: named_files
startup:
  timeout: 60s
merge:
  default: deep_merge
  paths:
    features: append
sensitive_paths:
  - database.password
sources:
  - type: environment_files
    search_paths: [config]
    default_file: default.yaml
    environment_file: "{environment}.yaml"
```

Explicit code overrides self-configuration; self-configuration overrides built-ins. Use `confii init --dry-run` and `confii plan` to inspect the result. The installed CLI help and versioned source are authoritative for field-level behavior.
