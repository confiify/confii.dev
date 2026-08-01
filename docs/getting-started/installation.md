---
title: Installation
description: Install the Confii Go v2 library, CLI, and optional cloud providers.
---

# Installation

## Prerequisites

- Go 1.25 or newer
- An existing Go module for the library
- `$(go env GOPATH)/bin` on `PATH` for the CLI

## Library and CLI

```bash
go get github.com/confiify/confii-go/v2@v2.1.0
go install github.com/confiify/confii-go/v2/confii@v2.1.0
confii --version
```

Pin the version in production. Commit `go.mod` and `go.sum`, then run `go mod verify` and your complete test suite.

## Optional cloud integrations

```bash
go get github.com/confiify/confii-go/loader/cloud/v2@latest
go get github.com/confiify/confii-go/secret/cloud/v2@latest
go build -tags aws ./...
```

Available tags are `aws`, `azure`, `gcp`, `vault`, and `ibm`. Keep the root, loader, and secret modules on compatible versions.

If `confii` is not found, add the Go binary directory to `PATH`. If a provider symbol is missing, confirm both its module and build tag.

Prefer workload identity or provider default credential chains. Never put cloud credentials in `.confii.yaml`.

Next: [create a project](/docs/getting-started/quick-start/).
