---
title: Error catalogue
description: Recognize and handle Confii configuration error categories.
---

# Error catalogue

| Stage     | Typical cause                         | Response                                       |
| --------- | ------------------------------------- | ---------------------------------------------- |
| Discovery | ambiguous self-configuration          | choose one family and verify working directory |
| Source    | missing file, timeout, authentication | fix source; retain previous runtime snapshot   |
| Parse     | malformed input                       | correct syntax and add regression fixture      |
| Merge     | invalid strategy or conflict          | make path policy explicit                      |
| Resolve   | missing secret or disabled resolver   | configure provider or trusted opt-in           |
| Convert   | incompatible Go type                  | fix producer or contract                       |
| Validate  | rule failed                           | reject candidate and report redacted path      |
| Lifecycle | operation after close                 | fix ownership and shutdown order               |
| Version   | unknown snapshot                      | verify identity and policy                     |

Log category, operation, and redacted source identity. Never log full configuration. In tests, assert structured error categories with `errors.Is` rather than brittle message text.
