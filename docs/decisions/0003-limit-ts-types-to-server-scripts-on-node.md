# Limit ts-types to server scripts on Node

Superseded by [0004](0004-limit-ts-types-to-typescript-that-runs-as-javascript.md).

`ts-types` only describes server scripts that AmericasM runs on Node.js. It compiles every other TypeScript script to Lua, client and shared ones included, so those need `tstl-types`.

## Considered options

- Entries for `client` and `shared` too: no TypeScript script on those sides runs as JavaScript.
- Support for AmericasM's built-in JavaScript runtime: it doesn't run TypeScript itself.

## Consequences

- The `server` entry repeats the server and shared functions of `tstl-types`, with other types: `nil` is `null`, and several results are an array.
- `on`, `onNet`, `emit`, `emitNet`, `setTick`, `clearTick`, `Wait`, `Delay` and `source` are declared although `sdk.json` has no entry that describes them on Node. They follow AmericasM's [modding guide](https://git.gtahub.st/Vonsek/AmericasM/src/branch/main/docs/MODDING_SDK.md), an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md).
- `CreateThread` and `SetTimeout` have entries in `sdk.json` but are not declared, because AmericasM doesn't offer them on Node.
