---
title: Merge strategies
description: Define predictable global and per-path configuration merges.
---

# Merge strategies

A merge strategy defines how a later layer combines with the candidate already assembled.

```go
cfg, err := confii.New[AppConfig](
    confii.WithMergeStrategy(confii.StrategyMerge),
    confii.WithMergeStrategyMap(map[string]confii.MergeStrategy{
        "database": confii.StrategyReplace,
        "features": confii.StrategyAppend,
    }),
)
```

![Composition and merge](/diagrams/composition-merge.svg)

Use deep merge for nested maps when partial overrides are expected, replace when a subtree must be atomic, and append only when ordering and duplicates are explicit.

Tests should cover base-only fields, scalar override, nested maps, collections, type conflicts, invalid strategies, and the final value origin.

A permissive merge cannot infer domain intent. Producers and consumers must agree on array ordering, null behavior, and indivisible subtrees.
