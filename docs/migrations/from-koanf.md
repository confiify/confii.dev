---
title: Migrating from Koanf
description: Map a Koanf provider pipeline to the Confii lifecycle.
---

# Migrating from Koanf

Koanf providers and parsers map naturally to Confii sources, but merge and watch behavior may differ.

List each provider in effective order, its parser, custom merge callbacks, delimiters, unmarshal configuration, and watch callbacks. Recreate that contract with explicit Confii loaders and per-path strategies.

Add source-plan assertions first. Then introduce typed validation, explanation, sensitive paths, and transactional reload one boundary at a time.

Migration is complete when valid outputs match intentionally, invalid inputs fail at the selected stage, runtime failures keep the last snapshot, and operators can explain a changed value. Keep a dated comparison fixture in CI through the rollback window.
