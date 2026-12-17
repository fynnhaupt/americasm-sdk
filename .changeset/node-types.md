---
'@americasm-sdk/ts-types': minor
---

Add types made from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json):

- `./client`, `./client/natives` and `./shared` for client and shared TypeScript, which AmericasM compiles to Lua. They use the types of `@americasm-sdk/tstl-types`.
- `./server` for server scripts that run on Node.js: 117 functions and the built-in events.
