---
title: Snapshots and rollback
description: Save, compare, and restore accepted Confii configuration versions.
---

# Snapshots and rollback

Snapshots preserve accepted states for comparison and restoration.

```go
version, err := cfg.SaveVersion("before-rollout")
if err != nil { return err }
if err := cfg.Rollback(version.ID); err != nil { return err }
```

Version operations preserve sensitivity metadata and use the same validation and publication boundaries as mutations.

Record why a snapshot exists and connect it to a deployment identifier. Limit retention according to policy. Protect persisted snapshots because display redaction does not make storage harmless.

Rollback restores configuration state, not external side effects. Coordinate connections, writes, and remote resource changes in the application deployment plan.
