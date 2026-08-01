---
title: Drift detection
description: Compare Confii configurations and detect unintended changes.
---

# Drift detection

Drift is the difference between an expected baseline and observed effective configuration.

```go
changes, err := cfg.DetectDrift(baseline)
if err != nil { return err }
for _, change := range changes {
    fmt.Println(change.Path, change.Kind)
}
```

Create a baseline only after validation and approval. Preserve type fidelity and redact sensitive paths.

Useful checks include deployment preflight, periodic conformance, and incident diagnosis. Reports should include baseline identity, active version, time, and source metadata.

Drift is evidence, not policy. Define allowed paths and response ownership outside the library, then test that policy with representative changes.
