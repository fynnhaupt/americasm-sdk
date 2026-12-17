---
'@americasm-sdk/tstl-types': minor
---

Remove the empty `server/compat` entry. AmericasM only lists natives for the client.

Breaking change: remove `@americasm-sdk/tstl-types/server/compat` from `types`. No declarations are lost, because the entry had none.
