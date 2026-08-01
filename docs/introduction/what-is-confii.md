---
title: What is Confii?
description: Understand the Confii ecosystem and the difference between configuration loading and management.
slug: /
---

# What is Confii?

Confii is a configuration-management ecosystem. It defines a lifecycle for turning multiple inputs into a validated, explainable, and operable application configuration.

**Confii Go v2.1.0 is production-ready.** Confii Python, TypeScript, and Rust are in development. Their existence describes the ecosystem direction, not current feature parity.

A loader answers "how do I read this value?" Confii also models ordered sources, environment selection, merge policy, secret resolution, validation, immutable publication, explanation, reload, drift, snapshots, rollback, events, and cleanup.

![Configuration lifecycle](/diagrams/configuration-flow.svg)

## Mental model

Each source produces a **layer**. Confii merges layers into a private **candidate**, resolves and validates it, and publishes it only when the complete transaction succeeds. Readers continue using the last accepted snapshot while a reload candidate is prepared.

Confii is useful when behavior must be consistent across services or auditable during incidents. For a small program with one immutable file, a narrower loader or custom code may be simpler.

Confii cannot make a remote provider available, prevent application code from logging a resolved secret, or decide whether every detected difference is operationally harmful. Provider SDKs are opt-in modules with explicit build tags.

Next: [install Confii Go](/docs/getting-started/installation/) or review [project status](/docs/getting-started/project-status/).
