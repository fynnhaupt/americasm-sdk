---
'@americasm-sdk/ts-types': minor
---

Type the `exports` global in `server`: register an export with `exports('name', fn)` and call another resource's with `exports['resource'].name(...)`. Add your resources to `AmericasmServerExports`. The new entry `server/exports` adds the server exports of AmericasM's built-in resources. A project that loads `server` together with `@types/node` now needs `skipLibCheck: true`.
