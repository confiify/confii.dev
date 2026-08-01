---
title: Confii CLI
description: Initialize, inspect, validate, explain, diff, and automate configuration.
---

# Confii CLI

```bash
go install github.com/confiify/confii-go/v2/confii@v2.1.0
confii --version
confii init --non-interactive --strategy named-files --format yaml
confii env
confii env list
confii plan
confii validate
confii load
confii explain database.host
confii connections test
```

Use explicit non-interactive flags in CI. Check documented exit status instead of parsing human prose. Keep exports and debug reports out of public logs.

`confii init` is idempotent, supports dry-run, preflights outputs, and requires intentional force for replacement. It does not delete obsolete files from a previous layout.

Shell completion and the full flag reference are available from `confii help` and subcommand `--help`.
