---
title: Cloud and provider integrations
description: Configure Confii Go cloud loaders and secret stores.
---

# Cloud and provider integrations

Provider SDKs live in separate modules.

| Provider        | Loader              | Secret store      | Tag     |
| --------------- | ------------------- | ----------------- | ------- |
| AWS             | S3, SSM             | Secrets Manager   | `aws`   |
| Azure           | cloud configuration | Key Vault         | `azure` |
| Google Cloud    | cloud configuration | Secret Manager    | `gcp`   |
| Vault / OpenBao | Stable              | KV-compatible     | `vault` |
| IBM Cloud       | configuration       | provider-specific | `ibm`   |

```bash
go get github.com/confiify/confii-go/loader/cloud/v2@latest
go get github.com/confiify/confii-go/secret/cloud/v2@latest
go test -tags aws ./...
```

Prefer workload identity and least privilege. Set deadlines, test connection failure, and document cache expiration.

Live OpenBao CI verifies Token, AppRole, and KV v2 operations. Other adapters have protocol tests and require provider-side identity setup.
