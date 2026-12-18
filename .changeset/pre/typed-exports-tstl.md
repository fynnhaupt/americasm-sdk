---
'@americasm-sdk/tstl-types': minor
---

Type the `exports` global: register an export with `exports('name', fn)` and call another resource's with `exports['resource'].name(...)`. Add your resources to `AmericasmClientExports` and `AmericasmServerExports`. The new entries `client/exports`, `server/exports` and `shared/exports` add the exports of AmericasM's built-in resources.
