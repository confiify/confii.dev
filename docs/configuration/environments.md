---
title: Environment selection
description: Choose named-file or sectioned environment configuration without ambiguous precedence.
---

# Environment selection

Confii supports two primary models. **Named files** keep shared values in `config/default.yaml` and small overrides in files such as `production.yaml`.

```yaml
default_environment: development
env_switcher: APP_ENV
environment_strategy: named_files
```

A **sectioned file** keeps `default`, `development`, and `production` sections together. Choose one model. Hybrid mode exists for controlled migrations and requires an explicit conflict policy.

Precedence is explicit `WithEnv`, environment switcher, project default, then the built-in empty selection. Keep the selector namespace separate from value overrides such as `MYAPP_SERVER__PORT`.

Use `confii env`, `confii env list`, and `confii plan` to verify behavior. Confii rejects ambiguous self-configuration families and accidental mixed environment models rather than guessing.
