---
title: Project status and compatibility
description: Current stability, compatibility, support, and limitations across the Confii ecosystem.
---

# Project status

| Implementation    | Status               | Current production claim |
| ----------------- | -------------------- | ------------------------ |
| Confii Go         | **Production ready** | v2.1.0                   |
| Confii Python     | In development       | None                     |
| Confii TypeScript | In development       | None                     |
| Confii Rust       | In development       | None                     |

The supplied v2.1.0 source declares Go 1.25.0 and toolchain 1.25.12. Cloud loaders and secret stores are separate v2 modules and should be upgraded together with the root module.

Confii follows semantic versioning and checks public API compatibility against the latest stable release. An incompatible public change requires a new major module path and migration guidance.

Known boundaries include provider availability, opt-in cloud dependency size, and application-owned secret logging. Live OpenBao CI covers Token and AppRole; other auth adapters use protocol-level tests. Cross-language behavior contracts are not yet production guarantees.

Check [releases](/releases/) before upgrading and [security](/security/) before production adoption.
