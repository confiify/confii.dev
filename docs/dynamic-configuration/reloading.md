---
title: Dynamic reload
description: Reload Confii configuration transactionally and safely under concurrency.
---

# Dynamic reload

File watching can trigger reload, or call `ReloadWithContext` explicitly.

```go
ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
defer cancel()
if err := cfg.ReloadWithContext(ctx); err != nil {
    // Previous snapshot remains active.
    return err
}
```

Confii prepares remote work on a private candidate and publishes only after resolution, transformation, validation, and materialization.

A trailing-edge debounce combines editor write bursts. Configure it for the deployment; zero retains immediate behavior.

Set deadlines, keep validation strict, observe success and rejection, keep callbacks fast, close watchers, and test invalid files, deleted includes, rapid writes, timeouts, and concurrent readers.

Filesystem watch semantics vary by platform. Use explicit triggers for remote sources without compatible notifications.
