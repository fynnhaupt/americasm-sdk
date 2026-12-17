---
'@americasm-sdk/ts-types': minor
---

Rename the `web` and `web/compat` entries to `ui` and `ui/compat`, because they only cover NUI, DUI and loading screen pages, not websites in general.

Breaking change: replace `@americasm-sdk/ts-types/web` with `@americasm-sdk/ts-types/ui` in `types`, and `@americasm-sdk/ts-types/web/compat` with `@americasm-sdk/ts-types/ui/compat`. The declarations are unchanged.
