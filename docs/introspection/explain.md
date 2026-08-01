---
title: Explain a value
description: Trace Confii value origins, layers, overrides, and redacted diagnostics.
---

# Explain a value

Ask Confii for evidence instead of reconstructing precedence from memory.

```go
info, err := cfg.Explain("database.host")
if err != nil { return err }
fmt.Println(info.Source)
```

`Explain` reports the current value or redaction, source, override count, and history. `Layers()` describes the stack. `SourcePlan()` shows intended order.

![Debugging operations](/diagrams/debugging-operations.svg)

Troubleshoot by confirming the environment, inspecting the source plan, explaining the path, checking merge strategy, and reviewing hooks or resolvers.

Source identities must not contain credentials. Custom loaders should supply stable, non-sensitive names. Treat debug output as operational data even with redaction.
