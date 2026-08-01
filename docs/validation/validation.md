---
title: Validation
description: Validate Confii candidates with struct tags, JSON Schema, and custom rules.
---

# Validation

Validation runs before publication. Confii Go supports struct tags, JSON Schema, and custom validators.

```go
type AppConfig struct {
    Port int `confii:"port" validate:"required,min=1,max=65535"`
}
cfg, err := confii.New[AppConfig](
    confii.WithValidateOnLoad(true),
    confii.WithStrictValidation(true),
)
```

Use JSON Schema when non-Go producers share the contract. Use a custom validator for cross-field or deployment policy such as requiring TLS in production.

Startup failure prevents construction. Reload validation failure rejects the private candidate while the previous snapshot remains available.

Tests should cover valid boundaries, invalid categories, missing values, conversion failures, redacted errors, and reload rollback. Validation cannot prove remote reachability; pair it with provider connection tests and health checks.
