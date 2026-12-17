# @americasm-sdk/ts-types

Type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) server scripts written in JavaScript or TypeScript that run on Node.js. Types only: the package contains no runtime code.

The types are made from AmericasM 3.5.0, as described in its [sdk.json](https://americasm.tech/api/v1/sdk.json).

Writing client scripts, or compiling to Lua with [TypeScriptToLua](https://typescripttolua.github.io)? Clients don't run JavaScript: use [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types) instead.

## Installation

```sh
pnpm add -D @americasm-sdk/ts-types @types/node typescript
```

## Usage

Add the package to `types` in your `tsconfig.json`:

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
    "types": ["@americasm-sdk/ts-types", "node"]
  }
}
```

The declarations are global, so your scripts use them without an import. For JavaScript files, add `"allowJs": true` and `"checkJs": true`.

AmericasM runs `.ts` files on Node.js without a build step and only removes their types. `erasableSyntaxOnly` reports syntax that this doesn't support, such as `enum`.

### Node.js resources

The server's owner has to list the resource in `allow_node_resources` in `server.toml`. Without it, JavaScript runs in AmericasM's built-in sandbox, which only has some of these functions.

### Differences from Lua

- A function with several results returns an array: `const [id, error] = WebSocketConnect(url)`.
- Lua's `nil` is `null`. `GetPlayerCoords` returns `undefined` when the position isn't known.
- `Wait` returns a promise: `await Wait(1000)`.
- `CreateThread` and `SetTimeout` don't exist. Use async functions and `setTimeout`.
- An empty list and an empty table both arrive as `[]`.
- Callbacks for AmericasM, such as the handler of `RegisterServerCallback`, can't return a result through a promise.

### Event types

`AddEventHandler` knows the arguments of AmericasM's built-in events, such as `playerDropped`. Add your own events by extending `AmericasmBuiltinEvents` in a `.d.ts` file:

```ts
interface AmericasmBuiltinEvents {
  'bank:paid': (playerId: number, amount: number) => void;
}
```

### Not included

The package only declares what `sdk.json` lists. The globals that AmericasM adds for Node.js only, such as `source`, `exports`, `on`, `onNet`, `emit`, `emitNet` and `setTick`, are not in it.

## License

[MIT](LICENSE)
