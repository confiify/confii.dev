---
title: Configuration lifecycle
description: Understand Confii startup, publication, mutation, reload, freeze, and cleanup.
---

# Configuration lifecycle

Confii separates construction from publication. Sources, secret resolution, hooks, materialization, and validation run against a private candidate. Only success becomes visible.

![Runtime lifecycle](/diagrams/runtime-lifecycle.svg)

`confii.New[T]()` supplies a background context with a 60-second safety timeout. Use `NewWithContext[T](ctx)` to inherit deployment cancellation, tracing, or a stricter deadline.

```go
if err := cfg.ReloadWithContext(ctx); err != nil {
    // The previous complete snapshot remains active.
    logger.Error("candidate rejected", "error", err)
}
```

Freeze configuration when policy forbids mutation. Runtime overrides and secret refresh participate in snapshot consistency.

Always call `Close()` to stop watchers and release owned providers. Coordinate it with application shutdown. After close, mutation and restore operations must not resurrect state.
