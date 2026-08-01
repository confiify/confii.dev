---
title: Migrating from Viper
description: Move a Viper-based Go application to Confii deliberately.
---

# Migrating from Viper

Do not translate APIs call by call. Inventory search paths, config names, environment key replacement, defaults, aliases, remote providers, watchers, unmarshal hooks, and implicit precedence.

1. Pin current behavior with tests.
2. Define the target typed configuration.
3. Create explicit source order and environment strategy.
4. Choose merge policy for arrays and nested maps.
5. Move defaults into a declared layer.
6. Add validation and sensitive paths.
7. Compare outputs outside production.
8. Switch reload only after failure tests pass.

Viper and Confii may differ on normalization, empty environment values, slice merge, and watcher timing. Treat each difference as a decision. Keep the old path for a controlled rollback window.
