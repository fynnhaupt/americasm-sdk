# @americasm-sdk/ts-types

Type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) server scripts written in TypeScript that run on Node.js. Types only: the package contains no runtime code.

The types are made from AmericasM 3.5.0, as described in its [sdk.json](https://americasm.tech/api/v1/sdk.json).

Server scripts run on Node only in resources that the server owner lists in `allow_node_resources`. AmericasM compiles all other TypeScript scripts to Lua, including every client and shared script. Use [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types) for those.

## Installation

```sh
pnpm add -D @americasm-sdk/ts-types @types/node typescript
```

Pick the version of `@types/node` that matches the server's Node.js version. `.ts` scripts need Node.js 22.13 or newer, and 22.18 or newer when they use `import` or `export`.

## Usage

Add the `server` entry to `types` in the `tsconfig.json` of your server scripts:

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
    "types": ["@americasm-sdk/ts-types/server"]
  }
}
```

AmericasM runs your `.ts` files directly, so there is nothing to build. `erasableSyntaxOnly` reports syntax that Node can't run, such as `enum`; it needs TypeScript 5.8 or newer.

The declarations are global, so your scripts use them without an import:

```ts
onNet('shop:buy', (item: string) => {
  const [balance, error] = GetPlayerMoney(source, 'cash');

  if (balance === null) {
    console.error(error);
    return;
  }

  emitNet('shop:bought', source, item, balance);
});
```

## Differences from Lua

The descriptions of the functions come from AmericasM and are written for Lua. On Node:

- `nil` is `null`, but a table field that is `nil` is missing, so it reads as `undefined`. This includes `NULL` columns in database rows.
- A function with several results returns an array. `GetPlayerCoords` returns `undefined` for an unknown player.
- A `null` at the end of an array is dropped, so `[1, null]` passes only one SQL parameter.
- `Wait` returns a promise, so use `await Wait(1000)`.
- `CreateThread` and `SetTimeout` don't exist. Use `setTick` and Node's `setTimeout`.

## Loose types

Some declarations use `any`, so TypeScript doesn't check these values. Annotate them yourself, for example `(item: string) => ...` in an event handler.

- `exports`, which `@types/node` already declares
- Arguments of custom events
- State bag values in `GetStateBag`, `SetStateBag` and `AddStateBagChangeHandler`
- Arguments and results in `RegisterServerCallback`
- SQL parameters in `DbQuery`, `DbExecute`, `MySqlExecute` and `MySqlTransaction`

Tables whose fields AmericasM doesn't describe, such as the `data` of `explosionEvent`, are `Record<string, unknown>`.

## License

[MIT](LICENSE)
