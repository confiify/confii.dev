---
title: Observability
description: Observe Confii access, changes, reloads, and failures without leaking values.
---

# Observability

Confii Go exposes lifecycle events and metrics for access and change. Record candidate acceptance, rejection, reload, extend, override restoration, secret refresh, or rollback.

## Safe telemetry

- Record event kind, duration, result, and bounded source identity.
- Avoid values, secrets, raw provider errors, and unbounded paths.
- Export through the application's OpenTelemetry pipeline.
- Test callbacks under concurrency and provider failure.

Events are detached from live state so listeners cannot mutate the snapshot through shared payloads. Keep listener work short and queue expensive processing outside the configuration path.
