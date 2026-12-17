# @americasm-sdk/tstl-types

Type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts written in TypeScript and compiled to Lua with [TypeScriptToLua](https://typescripttolua.github.io). Types only: the package contains no runtime code.

Not compiling to Lua? Use [`@americasm-sdk/ts-types`](https://www.npmjs.com/package/@americasm-sdk/ts-types) instead.

## Installation

Install the compiler next to this package:

```sh
pnpm add -D @americasm-sdk/tstl-types typescript-to-lua typescript@6.0.2
```

TypeScriptToLua only works with the exact TypeScript version it asks for as a peer dependency. `6.0.2` is the one for `typescript-to-lua` 1.37.5; newer releases may need another.

## Usage

Add the entry for your script's side to `types` in your `tsconfig.json`: `client`, `server`, or `shared` for code that runs on both. This example is for client scripts:

```json
{
  "$schema": "https://raw.githubusercontent.com/TypeScriptToLua/TypeScriptToLua/master/tsconfig-schema.json",
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "types": ["@americasm-sdk/tstl-types/client"]
  },
  "include": ["client/**/*.ts"],
  "tstl": {
    "luaTarget": "5.4",
    "luaLibImport": "require",
    "luaBundle": "client.lua",
    "luaBundleEntry": "client/main.ts"
  }
}
```

Then compile with `pnpm tstl`. The declarations are global, so your scripts use them without an import.

Client and server scripts run separately: give each side its own `tsconfig.json` and bundle.

### Sandbox

AmericasM runs scripts in a sandbox without parts of the Lua 5.4 standard library. Every entry declares only what the sandbox keeps, so using a removed function is a compile error:

- There is no `require`. Scripts that import other files need `luaBundle`, as above.
- `io`, `package`, `debug`, `load`, `loadfile`, `dofile`, `collectgarbage` and `string.dump` are gone.
- `os` only has `os.time`, `os.clock`, `os.date` and `os.difftime`.

Don't add `lua-types` to `types` yourself: it declares the removed functions again.

### Event types

`AddEventHandler` knows the arguments of AmericasM's built-in events, such as `playerDropped`. Add your own events by extending `AmericasmBuiltinEvents` in a `.d.ts` file:

```ts
interface AmericasmBuiltinEvents {
  'bank:paid': (this: void, playerId: number, amount: number) => void;
}
```

### Game natives

About 2,100 named game natives, such as `SetEntityVisible`, have their own entry. They only exist at runtime when your resource imports `americasm-compat-fivem`; without it they are `nil`. If your resource imports it, add the entry to the `types` of your client scripts:

```json
"types": ["@americasm-sdk/tstl-types/client", "@americasm-sdk/tstl-types/client/natives"]
```

There is a `server/natives` entry too, but it is empty for now: AmericasM only lists natives for the client.

- Names, parameters and purposes come from community research. The doc comment says when a name is unconfirmed.
- Parameters whose type isn't known are typed as `unknown`.
- Pass positions as one `vector3`, for example `{ x: 0, y: 0, z: 70 }`, not as three numbers.

### Loose types

Some declarations still use `any` and will get more precise types later:

- Event arguments in `RegisterNetEvent`, `TriggerEvent`, `TriggerServerEvent` and `TriggerClientEvent`, and in `AddEventHandler` for events it doesn't know
- State bag values in `GetStateBag`, `SetStateBag` and `AddStateBagChangeHandler`
- Arguments and results of server callbacks in `RegisterServerCallback`, `TriggerServerCallback` and `AwaitServerCallback`
- The reply in `RegisterNUICallback`
- Out-values of the `InvokeNative` functions
- SQL parameters in `DbQuery`, `DbExecute`, `MySqlExecute` and `MySqlTransaction`

Until then, TypeScript doesn't check these values, so annotate them yourself, for example `(playerId: number) => ...` in an event handler.

## License

[MIT](LICENSE)

Parts of `core/sandbox.d.ts` are copied from [lua-types](https://github.com/TypeScriptToLua/lua-types), MIT, Copyright (c) ark120202.

The game natives in `client/natives.d.ts` are based on data from NativeDB, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.
