---
title: Production checklist
description: Review Confii context, sources, validation, secrets, operations, and supply chain before deployment.
---

# Production checklist

## Startup and sources

- Use `NewWithContext` for deployment cancellation or tracing.
- Set startup and runtime deadlines; call `Close`.
- Prefer named files and one canonical environment vocabulary.
- Run `confii plan` in deployment preflight.

## Validation and secrets

- Enable strict validation on load.
- Add cross-field and environment rules.
- Route mixed secret providers explicitly.
- Declare sensitive paths and prefer workload identity.

## Runtime and supply chain

- Treat failed reloads as rejected candidates.
- Observe reload, refresh, drift, and rollback results.
- Test concurrent readers and invalid candidates.
- Protect exports and debug reports.
- Pin compatible modules and verify checksums, SBOMs, and provenance.
- Include only required provider build tags.
