---
'@americasm-sdk/ts-types': minor
---

Declare Node.js in the package, after `@types/node` 26.6.12 and AmericasM's Node host, so the `server` entry needs no `skipLibCheck`. `module`, `__filename` and `__dirname` are gone, because AmericasM's scripts don't have them. Remove `@types/node` from your project and from `types`, run your Node resources on Node.js 26 or newer, and drop `skipLibCheck` if you only needed it for this package.
