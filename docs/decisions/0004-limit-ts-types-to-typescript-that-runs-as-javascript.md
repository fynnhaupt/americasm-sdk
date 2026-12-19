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

- Only the `server` entry reaches Node's API, the Node core, so pages get no Node globals (see [0012](0012-declare-node-after-the-americasm-host.md)).
- The `server` entry repeats the server and shared functions of `tstl-types` whose `runtimes` in `sdk.json` include `node`, with other types: `nil` is `null`, and several results are an array.
- The globals that AmericasM adds on Node follow `nodeGlobals` and the `node` forms of `scriptGlobals`; the pages follow `pageGlobals` and `pageMessages`. Until 3.7.0, `sdk.json` didn't describe them, so they followed AmericasM's guides and code and were frozen.
- `CreateThread` and `SetTimeout` are not declared, because their `runtimes` lack `node`. `Wait` is declared as its `nodeGlobals` entry, which returns a promise.
