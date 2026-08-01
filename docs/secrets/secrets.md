---
title: Secrets
description: Resolve Confii secret placeholders safely across environment and cloud stores.
---

# Secret resolution

Configuration files should refer to secrets, not contain them.

```yaml
database:
  password: "${secret@vault:services/api/database}"
```

Confii supports environment-backed secrets and opt-in Vault/OpenBao, AWS, Azure, and Google Cloud providers.

![Secret resolution flow](/diagrams/secrets-flow.svg)

Prefer workload identity or short-lived authentication. Use explicit provider routing with multiple stores, and declare `sensitive_paths` for sensitive values that did not originate from a placeholder.

Confii preserves sensitivity metadata and redacts built-in diff, version, introspection, and documentation output. Application logging can still leak resolved values; never print the typed configuration.

Provider outages or expired credentials reject refresh candidates. Define cache expiration and operational response deliberately.
