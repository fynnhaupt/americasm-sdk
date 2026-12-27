# @americasm-sdk/tstl-types

Type definitions for [AmericasM](https://git.gtahub.st/Vonsek/AmericasM) scripts written in TypeScript and compiled to Lua with [TypeScriptToLua](https://typescripttolua.github.io). Types only: the package contains no runtime code.

The types are generated from the `sdk.json` of AmericasM 6.4.0, as it is at the tag `v6.4.0`. They don't cover all of 6.4.0: the [published `sdk.json`](https://americasm.tech/api/v1/6.4.0.json) also has 23 engine functions, such as `GetVehicleTuning`, `CreateWeaponPickup` and `SetPedWalk`, some compat and door functions, such as `SetVehicleDoorOpen`, and the server events `OnPlayerSuspected`, `OnPlayerWeaponMissing` and `pedArrived`. It also gives servers `SetPlayerArmour` and `playerArrested`, which only client scripts have here. Where `sdk.json` describes something wrongly or loosely, so do the types: report that to [AmericasM](https://git.gtahub.st/Vonsek/AmericasM/issues).

They also fit the `.ts` scripts that AmericasM compiles to Lua itself; for those you only need the types, not the compiler setup below.

For server scripts that run on Node.js, and for NUI, DUI and loading screen pages, use [`@americasm-sdk/ts-types`](https://www.npmjs.com/package/@americasm-sdk/ts-types) instead.

## Entries

Add the entries you need to `types` in your `tsconfig.json`. Start with the entry for your script's side, `client`, `server` or `shared`, then add the others next to it as your resource needs them:

| Entry                                      | Add it when                                                                       | Details             |
| ------------------------------------------ | --------------------------------------------------------------------------------- | ------------------- |
| `@americasm-sdk/tstl-types/client`         | You write client scripts                                                          | [Usage](#usage)     |
| `@americasm-sdk/tstl-types/server`         | You write server scripts                                                          | [Usage](#usage)     |
| `@americasm-sdk/tstl-types/shared`         | You write shared scripts, which run on both sides                                 | [Usage](#usage)     |
| `@americasm-sdk/tstl-types/client/exports` | Your client scripts call exports of built-in resources, such as `americasm-admin` | [Exports](#exports) |
| `@americasm-sdk/tstl-types/server/exports` | Your server scripts call exports of built-in resources                            | [Exports](#exports) |
| `@americasm-sdk/tstl-types/shared/exports` | Your shared scripts call exports that built-in resources offer on both sides      | [Exports](#exports) |
| `@americasm-sdk/tstl-types/lib`            | Your resource imports `@americasm-lib/init.lua`, on any side                      | [lib](#lib)         |
| `@americasm-sdk/tstl-types/client/compat`  | Your resource imports `americasm-compat-fivem`, for client scripts                | [Compat](#compat)   |
| `@americasm-sdk/tstl-types/server/compat`  | Your resource imports `americasm-compat-fivem`, for server scripts                | [Compat](#compat)   |
| `@americasm-sdk/tstl-types/shared/compat`  | Your resource imports `americasm-compat-fivem`, for shared scripts                | [Compat](#compat)   |
| `@americasm-sdk/tstl-types/server/mysql`   | Your resource imports `@americasm-mysql/lib/MySQL.lua`, for server scripts        | [MySQL](#mysql)     |

## Installation

If AmericasM compiles your scripts, install only the types and the package they reference:

```sh
pnpm add -D @americasm-sdk/tstl-types @typescript-to-lua/language-extensions
```

To compile them yourself, install the compiler next to these packages:

```sh
pnpm add -D @americasm-sdk/tstl-types @typescript-to-lua/language-extensions typescript-to-lua typescript@6.0.2
```

Don't install [lua-types](https://github.com/TypeScriptToLua/lua-types) as well, and remove it from your project and from `types` if you have it: the entries declare the Lua standard library themselves (see [Sandbox](#sandbox)), and `lua-types` would clash with them and declare the missing functions again.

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

AmericasM runs scripts in a sandbox without parts of the Lua 5.4 standard library. Every entry declares the standard library itself, with only what the sandbox has, so TypeScript reports a function that is missing at runtime:

- There is no `require`. Scripts that import other files need `luaBundle`, as above. The [`lib`](#lib) entry declares the `require` that `@americasm-lib/init.lua` installs.
- `io`, `package`, `loadfile`, `dofile`, `collectgarbage` and `string.dump` are gone.
- `load` only runs the unchanged text of a `.lua` or `.luau` file that `LoadResourceFile` returned to the same resource, or two such files joined by one newline. For other text it returns nil and a message.
- `debug` only has `debug.traceback` and `debug.getinfo`, and they tell little: there are no line numbers.
- `os` only has `os.time`, `os.clock`, `os.date` and `os.difftime`. `os.clock` counts the seconds since the resource's Lua VM started.
- Metatables can't have `__gc` or `__close`.
- The pattern functions of `string` and `string.rep` raise an error past the sandbox's limits, such as a subject over 64 KiB. Their doc comments list them.

AmericasM also adds a few functions that Lua 5.4 doesn't have, such as `table.clone`, `table.wipe`, `string.strsplit` and `math.pow`. The entries declare them too.

The entries also include TypeScriptToLua's [language extensions](https://typescripttolua.github.io/docs/advanced/language-extensions), such as `LuaMultiReturn`. You don't need to add them to `types` yourself.

### Globals

Every entry also declares the globals that AmericasM gives each script without an import:

- `source`: the server id of the player whose event or command is being handled, or 0 for a local event; nil before the first handler runs
- `GlobalState`: the state bag that the server and every client share
- `json`: `json.encode` and `json.decode`
- `Citizen`: `Citizen.CreateThread`, `Citizen.SetTimeout` and `Citizen.Wait`, and `Citizen.InvokeNative` on the client, for code written against FiveM

There is no `console`, because Lua has none at runtime. Use `print`.

`GlobalState` takes any key, typed `any`. Type the keys your resource uses by extending `AmericasmGlobalState` with `AmericasmDefineGlobalState` in a `.d.ts` file that every side's `tsconfig.json` includes, because both sides see the same values:

```ts
interface AmericasmGlobalState extends AmericasmDefineGlobalState<{
  weather?: string;
}> {}
```

Then `GlobalState.weather` is a `string | undefined` on every side. A key is `nil` until something sets it, so `AmericasmDefineGlobalState` reports a key that isn't optional, and a value that is a function, which can't cross the state bag. Every resource on the server shares `GlobalState`, so declare only the keys your resource reads or writes.

### Checked declarations

You declare your own events, exports, NUI callbacks, messages and `GlobalState` keys by extending interfaces of this package in a `.d.ts` file. Pass your entries through the define type of each interface, as the examples in this README do: `AmericasmDefineEvents`, `AmericasmDefineExports`, `AmericasmDefineNuiCallbacks`, `AmericasmDefineNuiMessages` and `AmericasmDefineGlobalState`. It reports an entry that has the wrong shape, such as a handler without `this: void` or a misspelled `payload`, at your declaration. Without it, such an entry compiles and only gives wrong types.

Extending the interfaces directly, as in `interface AmericasmClientEvents { … }`, still works, but nothing checks the entries. The check has two limits:

- `skipLibCheck` skips your own `.d.ts` files too, so leave it off. This package doesn't need it.
- TypeScript reports only the first bad entry of each declaration. Fix it, and the next one shows.

### Event types

`AddEventHandler` knows the arguments of AmericasM's built-in events, such as `playerDropped`. Add your own in a `.d.ts` file, by the side whose scripts handle the event: one that both sides handle in `AmericasmSharedEvents`, a client one in `AmericasmClientEvents`, a server one in `AmericasmServerEvents`. Client scripts know the shared and the client events, server scripts the shared and the server events, and shared scripts only the shared ones. Declare each event once:

```ts
interface AmericasmSharedEvents extends AmericasmDefineEvents<{
  'bank:ready': (this: void) => void;
}> {}

interface AmericasmClientEvents extends AmericasmDefineEvents<{
  'bank:paid': (this: void, amount: number) => void;
}> {}
```

A client script's handler for `bank:paid` gets an `amount: number`; in a shared or server script, `bank:paid` takes any handler. Every handler needs `this: void`, or TypeScriptToLua passes it an extra argument; `AmericasmDefineEvents` reports one without it.

### NUI callbacks

`RegisterNUICallback` knows the callbacks you declare in `AmericasmNuiCallbacks`, in a `.d.ts` file: `payload` is what the page sends and the handler gets as `data`, `reply` what the handler passes to `cb`. Include the same file in the `tsconfig.json` of your page, which uses [`@americasm-sdk/ts-types`](https://www.npmjs.com/package/@americasm-sdk/ts-types), so both ends of each callback share its types. Callbacks of other resources can have the same names, so prefix yours:

```ts
interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{
  'shop:buy': { payload: { item: string }; reply: { balance: number } };
}> {}
```

`AmericasmDefineNuiCallbacks` reports a callback with a key other than `payload` and `reply`, such as `paylod`, and a `payload` that isn't a table.

```ts
RegisterNUICallback('shop:buy', (data, cb) => {
  cb({ balance: 100 - data.item.length });
});
```

A callback without `payload` gets an empty `data`. When `reply` can be `undefined`, such as `reply: undefined` for a callback that answers nothing, call `cb()` without an argument; the page gets `{}`. For another name, `data` is `Record<string, unknown>` and `cb` takes any reply or none.

### Messages

`SendNUIMessage` knows the messages you declare in `AmericasmNuiMessages`, in a `.d.ts` file, by type: each entry is the `data` of its message, and the message is `{ type, data }`. Use `undefined` for a message without `data`. The same messages cover DUI pages and the loading screen. Include the same file in the `tsconfig.json` of your pages, so they get the same types:

```ts
interface AmericasmNuiMessages extends AmericasmDefineNuiMessages<{
  'hud:update': { speed: number };
  'hud:hide': undefined;
}> {}
```

`AmericasmDefineNuiMessages` reports a message whose `data` is a function.

```ts
SendNUIMessage({ type: 'hud:update', data: { speed: 64 } });
SendNUIMessage({ type: 'hud:hide' });
```

Once you declare a message, `SendNUIMessage` takes only declared ones as a table. A JSON string isn't checked. While `AmericasmNuiMessages` is empty, it takes any table.

`SendLoadingScreenMessage` takes the same messages. Any client resource can send to the loading screen, so declare the messages of every resource that does, in a file that their client scripts and the loading screen all include:

```ts
interface AmericasmNuiMessages extends AmericasmDefineNuiMessages<{
  'tips:show': { text: string };
}> {}
```

```ts
SendLoadingScreenMessage({ type: 'tips:show', data: { text: 'Press F8 for the console.' } });
```

`SendDuiMessage` takes any table or a JSON string, so it checks nothing. Type the message as `AmericasmNuiMessage` first, so it matches what the DUI page expects:

```ts
const message: AmericasmNuiMessage = { type: 'hud:update', data: { speed: 64 } };
SendDuiMessage(dui, json.encode(message));
```

### Exports

Register an export with `exports('price', (item: string) => 100)`. Call another resource's export with `exports['shop'].price('apple')`; it compiles to `exports["shop"].price("apple")`.

`exports` only knows the resources you tell it about. Add your own in a `.d.ts` file, by where the export is registered: a shared script's in `AmericasmSharedExports`, a client script's in `AmericasmClientExports`, a server script's in `AmericasmServerExports`. Client scripts can call the shared and the client exports, server scripts the shared and the server exports, and shared scripts only the shared ones, because they run once on each side. A resource can have exports in more than one interface:

```ts
// The shop registers `price` in a shared script and `open` in a client script.
interface AmericasmSharedExports extends AmericasmDefineExports<{
  shop: {
    price(this: void, item: string): number;
  };
}> {}

interface AmericasmClientExports extends AmericasmDefineExports<{
  shop: {
    open(this: void): void;
  };
}> {}
```

A client script can call `exports['shop'].price` and `exports['shop'].open`; a shared or server script only `price`. Every function needs `this: void`; `AmericasmDefineExports` reports one without it.

The exports of AmericasM's built-in resources, such as `americasm-admin` and `asx-core`, have their own entries. Each one only exists while the server runs that resource, so add the entry for your side only if you use them:

```json
"types": ["@americasm-sdk/tstl-types/client", "@americasm-sdk/tstl-types/client/exports"]
```

The entries are `client/exports`, `server/exports` and `shared/exports`. `shared/exports` has the exports that a resource offers on both sides with the same parameter names and types and the same results, such as `SafeExport` of `americasm-compat-fivem`; `client/exports` and `server/exports` include them. `americasm-compat-fivem`'s `GetVehicleNumberPlateText` is not shared: it takes a vehicle handle on the client and a network ID on the server.

### lib

The `lib` global of `@americasm-lib`, with helpers for zones, targets, server callbacks and on-screen UI, has its own entry. It only exists at runtime when your resource imports `@americasm-lib/init.lua`; without it, `lib` is `nil`. If your resource imports it, add the entry next to your side's:

```json
"types": ["@americasm-sdk/tstl-types/client", "@americasm-sdk/tstl-types/lib"]
```

The entry is the same for every side. Some members only work on one side, such as `lib.callback.register` on the server and `lib.callback.await` on the client; their descriptions say so.

The import also installs a global `require`, which the entry declares: `require('modules.utils')` runs `modules/utils.lua` of your resource once and returns what it returns.

### Compat

A resource that imports `americasm-compat-fivem` gets the globals that FiveM scripts expect, such as `Compat`, `vector3`, `promise` and `Player`. Without the import they are `nil`, so they have their own entries, one per side. If your resource imports it, add the compat entry of your side to `types`. This example is for server scripts:

```json
"types": ["@americasm-sdk/tstl-types/server", "@americasm-sdk/tstl-types/server/compat"]
```

```ts
const position = vector3(1, 2, 3).add(vec3(0, 0, 1));
print(json.encode({ x: position.x }));
Player(source!).state.set('job', 'police');
```

- `shared/compat` has the globals of both sides, such as `Compat`, `msgpack`, the vectors, `promise` and `joaat`.
- `server/compat` adds the server ones, such as `GetPlayerPed`, `TriggerLatentClientEvent`, `CreateVehicle` and `io`.
- `client/compat` adds the client ones, such as `LocalPlayer`, `PlayerId` and the `Mumble` functions, and about 2,600 named game natives, such as `SetEntityVisible`.

`server/compat` and `client/compat` include `shared/compat`. Vectors that compat creates support Lua's operators through methods: `a.add(b)` compiles to `a + b`.

For the game natives:

- The doc comment holds the native's hash and, for some natives, what it does. Parameters whose purpose isn't known have names such as `p0`.
- Parameters whose type isn't known are typed as `unknown`.
- Pass positions as three numbers, `x, y, z`, not as one `vector3`.
- Values that a native returns through out-parameters come back after its own result.

### MySQL

A server script whose resource imports `@americasm-mysql/lib/MySQL.lua` gets the `MySQL` global and the exports `oxmysql`, `mysql-async` and `ghmattimysql`, which run on the server's database. Without the import they are `nil`, so they have their own entry. If your resource imports it, add the entry to the `types` of your server scripts:

```json
"types": ["@americasm-sdk/tstl-types/server", "@americasm-sdk/tstl-types/server/mysql"]
```

```ts
MySQL.query('SELECT * FROM users WHERE id = ?', [id], (rows) => print(rows));
exports.oxmysql.query('SELECT * FROM users', [], (rows) => print(rows));

CreateThread(() => {
  const row = MySQL.single.await('SELECT * FROM users WHERE id = ?', [id]);
  print(row);
});
```

Each function answers with a callback on a later tick. Its `await`, or the export's result form, such as `querySync`, returns the result instead; call those inside `CreateThread` or an event handler. The exports are on your resource's own `exports`: other resources can't call them through its name.

### Loose types

AmericasM can't know the type of every value. The entries declare these in two ways:

- What you pass in is `unknown`, so any value fits: the arguments of `TriggerEvent`, `TriggerServerEvent` and `TriggerClientEvent`, state bag values, and the arguments of the `InvokeNative` functions.
- What you get is `any`, so TypeScript doesn't check how you use it: the arguments of handlers for events and server callbacks that you didn't declare, state bag values, results of server callbacks, and out-values of the `InvokeNative` functions.

Annotate what you get yourself, for example `(playerId: number) => ...` in an event handler, or declare it (see [Checked declarations](#checked-declarations)).

Tables whose fields AmericasM doesn't describe, such as database rows, are `Record<string, unknown>`. To pass a value of an `interface` where one is asked for, copy it with `{ ...value }` or declare it as a `type`: TypeScript doesn't accept an interface there.

A function inside such a table, or passed as `unknown`, has no declared type either, so TypeScriptToLua gives it an extra first parameter and its arguments shift. This affects the `onComplete` of `lib.progressBar`, for example. Put `/** @noSelfInFile */` at the top of the file that has them:

```ts
/** @noSelfInFile */
lib.progressBar({
  onComplete: (...args: unknown[]) => print(...args)
});
```

## License

[MIT](LICENSE)

The game natives in `client/compat.d.ts` are based on data from NativeDB, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.
