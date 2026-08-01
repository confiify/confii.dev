---
title: Five-minute quick start
description: Create a typed, environment-aware Confii Go application.
---

# Five-minute quick start

```bash
mkdir my-service
cd my-service
go mod init example.com/my-service
go get github.com/confiify/confii-go/v2@v2.1.0
go install github.com/confiify/confii-go/v2/confii@v2.1.0
confii init --non-interactive --strategy named-files --format yaml
```

Create `main.go`:

```go
package main

import (
    "fmt"
    "log"
    confii "github.com/confiify/confii-go/v2"
)

type AppConfig struct {
    Server struct {
        Host string `confii:"host"`
        Port int `confii:"port" validate:"required,min=1,max=65535"`
    } `confii:"server"`
}

func main() {
    cfg, err := confii.New[AppConfig]()
    if err != nil { log.Fatal(err) }
    defer cfg.Close()
    values, err := cfg.Typed()
    if err != nil { log.Fatal(err) }
    fmt.Printf("%s:%d\n", values.Server.Host, values.Server.Port)
}
```

```bash
confii env
confii plan
confii validate
go run .
APP_ENV=production go run .
```

The generated development configuration prints `127.0.0.1:8080`; production overrides the host while retaining the shared port.

A malformed source, unresolved required secret, hook error, or strict validation error stops construction. During runtime reload, the failed candidate is rejected and the previous snapshot stays live.
