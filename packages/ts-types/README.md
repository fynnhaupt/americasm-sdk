# @americasm-sdk/ts-types

Type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts: TypeScript on the client and in shared scripts, and TypeScript or JavaScript on Node.js on the server. Types only: the package contains no runtime code.

The types are made from AmericasM 3.5.0, as described in its [sdk.json](https://americasm.tech/api/v1/sdk.json).

Writing server TypeScript that doesn't run on Node.js, or compiling with [TypeScriptToLua](https://typescripttolua.github.io) yourself? Use [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types) instead.

## Installation

```sh
pnpm add -D @americasm-sdk/ts-types @types/node typescript
```

## Usage

The client and the server run scripts differently, so give each side its own `tsconfig.json`, and shared scripts one too. The declarations are global, so your scripts use them without an import.

### Client and shared

AmericasM compiles the `.ts` files that `resource.toml` lists as client or shared scripts to Lua, without a build step. This example is for client scripts; for shared ones, use `@americasm-sdk/ts-types/shared` in `types`:

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "types": ["@americasm-sdk/ts-types/client"]
  }
}
```

- The entries are plain TypeScript: a function with several results returns a tuple, and Lua's `nil` is `undefined`. AmericasM compiles with its own types, which turn this into the right Lua.
- They only declare what `sdk.json` lists, so there is no `print` and nothing else from Lua.
- If you compile with TypeScriptToLua yourself, use `@americasm-sdk/tstl-types`: with the types here, functions with several results would compile to wrong Lua.
- Destructure a function with several results: `const [street, crossing] = GetStreetNameAtCoord(x, y, z)`.
- For the named game natives, also add `@americasm-sdk/ts-types/client/natives`. They need the `americasm-compat-fivem` resource.
- Shared `.ts` scripts are compiled to Lua even when the resource's server scripts run on Node.js.
- Clients don't run plain `.js` files.
- AmericasM checks types with its own copy when the resource starts; this package is for your editor and for `tsc`. It doesn't overwrite a `tsconfig.json` you wrote yourself.

### Server on Node.js

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "erasableSyntaxOnly": true,
    "types": ["@americasm-sdk/ts-types/server", "node"]
  }
}
```

For JavaScript files, add `"allowJs": true` and `"checkJs": true`.

AmericasM runs `.ts` files on Node.js without a build step and only removes their types. `erasableSyntaxOnly` reports syntax that this doesn't support, such as `enum`.

The server's owner has to list the resource in `allow_node_resources` in `server.toml`. Without it, TypeScript is compiled to Lua, so use `@americasm-sdk/tstl-types/server`, and JavaScript runs in AmericasM's built-in sandbox, which only has some of these functions.

#### Differences from Lua

- A function with several results returns an array: `const [id, error] = WebSocketConnect(url)`.
- Lua's `nil` is `null`. `GetPlayerCoords` returns `undefined` when the position isn't known.
- `Wait` returns a promise: `await Wait(1000)`.
- `CreateThread` and `SetTimeout` don't exist. Use async functions and `setTimeout`.
- An empty list and an empty table both arrive as `[]`.
- Callbacks for AmericasM, such as the handler of `RegisterServerCallback`, can't return a result through a promise.

#### Event types

`AddEventHandler` knows the arguments of AmericasM's built-in events, such as `playerDropped`. Add your own events by extending `AmericasmBuiltinEvents` in a `.d.ts` file:

```ts
interface AmericasmBuiltinEvents {
  'bank:paid': (playerId: number, amount: number) => void;
}
```

#### Not included

The entry only declares what `sdk.json` lists. The globals that AmericasM adds for Node.js only, such as `source`, `exports`, `on`, `onNet`, `emit`, `emitNet` and `setTick`, are not in it.

## License

[MIT](LICENSE)

The game natives in `client/natives.d.ts` are based on data from NativeDB, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.
