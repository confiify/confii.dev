---
title: Type-safe configuration
description: Materialize Confii values into Go structs and handle conversion errors.
---

# Type-safe configuration

`Config[T]` keeps the desired application shape in the type system and returns `*T` from `Typed()`.

```go
type AppConfig struct {
    Server struct {
        Port int `confii:"port" validate:"min=1,max=65535"`
    } `confii:"server"`
}

cfg, err := confii.New[AppConfig]()
if err != nil { return err }
values, err := cfg.Typed()
if err != nil { return err }
```

Typed materialization applies conversion rules and reports incompatible or missing required values. Treat these as configuration failures.

Use typed getters for isolated values and generic materialization for the application contract. Keep defaults in a declared layer instead of scattering fallbacks through call sites.

Values are copied across isolation boundaries so caller mutation cannot silently alter internal state. Still treat returned values as immutable unless a documented runtime mutation is intended.
