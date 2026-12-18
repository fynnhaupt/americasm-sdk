# Limit ts-types to TypeScript that runs as JavaScript

`ts-types` describes the TypeScript that AmericasM doesn't compile to Lua: server scripts on Node.js, in the entry `server`, and the pages of NUI, DUI and loading screens, in the entry `ui`. Every other script, client and shared ones included, is compiled to Lua and needs `tstl-types`.

## Considered options

- A `web-types` package: `@types/node` could stay a required peer of `ts-types`, but a whole package for a few types.
- `client/web` in `tstl-types`: next to the functions that talk to pages, but pages don't run as Lua, and their authors would have to install the Lua types.
- The name `client/web` in `ts-types`: suggests that the package covers client scripts.
- The names `nui` and `dui`: one page can be used as either, so the entries would repeat each other.
- The name `web`: suggests websites in general, but the entry only covers the pages that AmericasM shows in the game.
- Entries for `client` and `shared`: no TypeScript script on those sides runs as JavaScript.
- Support for AmericasM's built-in JavaScript runtime: it doesn't run TypeScript itself.

## Consequences

- `@types/node` is an optional peer dependency, because pages don't need it. Package managers no longer warn server authors when it is missing.
- The `server` entry repeats the server and shared functions of `tstl-types`, with other types: `nil` is `null`, and several results are an array.
- Some declarations have no entry in `sdk.json` that describes them, an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md). They are frozen: they change only to match `sdk.json` or where [0002](0002-use-sdk-json-as-the-source-of-truth.md) allows AmericasM's code, and no new ones are added, except as [0007](0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md) allows. [0009](0009-type-nui-callbacks-by-name.md) and [0010](0010-type-nui-messages-by-type.md) say which declarations this doesn't cover. The sources below are where they came from, not where to update them from. AmericasM is asked to describe them in `sdk.json` in [#255](https://github.com/Vonsek/AmericasM/issues/255) (Node) and [#254](https://github.com/Vonsek/AmericasM/issues/254) (pages).
  - `on`, `onNet`, `emit`, `emitNet`, `setTick`, `clearTick`, `Wait`, `Delay` and `source` in `server` follow AmericasM's [modding guide](https://github.com/Vonsek/AmericasM/blob/main/docs/MODDING_SDK.md).
  - The messages in `ui` follow the same guide. It doesn't give the shape of a callback's payload and reply or say that DUI pages can send callbacks, so those follow AmericasM's [source](https://github.com/Vonsek/AmericasM/tree/v3.6.0/crates).
  - `GetParentResourceName` in `ui/compat` follows the [migration guide](https://github.com/Vonsek/AmericasM/blob/main/docs/MIGRATING_FROM_FIVEM.md).
- `CreateThread` and `SetTimeout` have entries in `sdk.json` but are not declared, because AmericasM doesn't offer them on Node.
