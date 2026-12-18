---
'@americasm-sdk/tstl-types': minor
---

Add the opt-in entry `lib`, which declares the `lib` global of `@americasm-lib` for all sides. Add it to `types` next to your side's entry if your resource imports `@americasm-lib/init.lua`:

```json
"types": ["@americasm-sdk/tstl-types/client", "@americasm-sdk/tstl-types/lib"]
```
