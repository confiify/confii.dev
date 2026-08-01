---
title: Testing configuration
description: Test Confii configuration success, failure, concurrency, and operational behavior.
---

# Testing configuration

Test shared defaults, each environment override, conversion failure, validation boundaries, secret provider failure and redaction, accepted and rejected reloads, drift, rollback, and shutdown cleanup.

```go
func TestProductionConfig(t *testing.T) {
    t.Setenv("APP_ENV", "production")
    cfg, err := confii.New[AppConfig]()
    require.NoError(t, err)
    t.Cleanup(func() { require.NoError(t, cfg.Close()) })

    values, err := cfg.Typed()
    require.NoError(t, err)
    require.Equal(t, "0.0.0.0", values.Server.Host)
}
```

Run with `-race` on supported platforms. Keep provider integration tests isolated and use fake, local, or short-lived credentials. Never put real secrets in fixtures or output.
