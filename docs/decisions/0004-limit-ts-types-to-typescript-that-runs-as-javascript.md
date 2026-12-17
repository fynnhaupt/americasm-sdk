# Limit ts-types to TypeScript that runs as JavaScript

`ts-types` describes the TypeScript that AmericasM doesn't compile to Lua: server scripts on Node.js, in the entry `server`, and the pages of NUI, DUI and loading screens, in the entry `web`. Every other script, client and shared ones included, is compiled to Lua and needs `tstl-types`.

## Considered options

- A `web-types` package: `@types/node` could stay a required peer of `ts-types`, but a whole package for a few types.
- `client/web` in `tstl-types`: next to the functions that talk to pages, but pages don't run as Lua, and their authors would have to install the Lua types.
- The name `client/web` in `ts-types`: suggests that the package covers client scripts.
- The names `nui` and `dui`: one page can be used as either, so the entries would repeat each other.
- Entries for `client` and `shared`: no TypeScript script on those sides runs as JavaScript.
- Support for AmericasM's built-in JavaScript runtime: it doesn't run TypeScript itself.

## Consequences

- `@types/node` is an optional peer dependency, because pages don't need it. Package managers no longer warn server authors when it is missing.
- `web` never references `server` or `@types/node`.
- The `server` entry repeats the server and shared functions of `tstl-types`, with other types: `nil` is `null`, and several results are an array.
- Some declarations have no entry in `sdk.json` that describes them, an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md):
  - `on`, `onNet`, `emit`, `emitNet`, `setTick`, `clearTick`, `Wait`, `Delay` and `source` in `server` follow AmericasM's [modding guide](https://github.com/Vonsek/AmericasM/blob/main/docs/MODDING_SDK.md).
  - The messages in `web` follow the same guide. It doesn't give the shape of a callback's reply or say that DUI pages can't send callbacks, so those follow AmericasM's [NUI host](https://github.com/Vonsek/AmericasM/blob/v3.5.0/crates/americasm-nui/src/host.rs).
  - `GetParentResourceName` in `web/compat-fivem` follows the [migration guide](https://github.com/Vonsek/AmericasM/blob/main/docs/MIGRATING_FROM_FIVEM.md).
- `CreateThread` and `SetTimeout` have entries in `sdk.json` but are not declared, because AmericasM doesn't offer them on Node.
