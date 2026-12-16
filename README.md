# AmericasM Types

<div>
  <img src="https://img.shields.io/badge/Status-WIP-blue" alt="Status">
  <a href="https://github.com/fynnhaupt/americasm-types/actions/workflows/deploy.yaml">
    <img src="https://github.com/fynnhaupt/americasm-types/actions/workflows/deploy.yaml/badge.svg" alt="Deploy">
  </a>
  <a href="https://github.com/fynnhaupt/americasm-types/actions/workflows/audit.yaml">
    <img src="https://github.com/fynnhaupt/americasm-types/actions/workflows/audit.yaml/badge.svg" alt="Audit">
  </a>
</div>

## What is this?

TypeScript type definitions for [AmericasM](https://github.com/Vonsek/AmericasM).

Released as a public npm package on [npm](https://www.npmjs.com/package/americasm-types).

## Installation

```sh
pnpm add -D americasm-types
```

Then add the types for the side you are scripting to your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "types": ["americasm-types/client"]
  }
}
```

Use `americasm-types/server` for server scripts and `americasm-types/shared` for shared ones.

Each side also has a `/lua` entry with the types for [TypeScriptToLua](https://typescripttolua.github.io):

| Side   | Default                  | Lua                          |
| ------ | ------------------------ | ---------------------------- |
| Client | `americasm-types/client` | `americasm-types/client/lua` |
| Server | `americasm-types/server` | `americasm-types/server/lua` |
| Shared | `americasm-types/shared` | `americasm-types/shared/lua` |

### TypeScriptToLua

Install the compiler and the Lua types next to this package:

```sh
pnpm add -D americasm-types typescript-to-lua lua-types
```

Give each side its own `tsconfig.json` with one entry. The client and server entries include the shared one, and every entry brings the Lua 5.4 standard library:

```json
{
  "$schema": "https://raw.githubusercontent.com/TypeScriptToLua/TypeScriptToLua/master/tsconfig-schema.json",
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "types": ["americasm-types/client/lua"]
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

AmericasM runs scripts in a sandbox, so some of what TypeScript accepts is `nil` at runtime:

- There is no `require`. Scripts that import other files need `luaBundle`, as above.
- `io`, `package`, `debug`, `load`, `loadfile`, `dofile`, `collectgarbage` and `string.dump` are gone.
- `os` only has `os.time`, `os.clock`, `os.date` and `os.difftime`.

#### Compat

Resources that import `americasm-compat-fivem` get FiveM-style globals such as `json`, `vector3`, `promise` and `GetEntityCoords`. The `/lua/compat` entries type them. Use one **instead of** the `/lua` entry of that side, which it includes:

| Side   | Entry                               |
| ------ | ----------------------------------- |
| Client | `americasm-types/client/lua/compat` |
| Server | `americasm-types/server/lua/compat` |
| Shared | `americasm-types/shared/lua/compat` |

The globals only exist after `Compat.InstallGlobals()`. Resources converted from `fxmanifest.lua` call it by themselves.

TypeScript has no operators for vectors, so they are methods that compile to the Lua operator:

```ts
const distance = GetEntityCoords(ped)
  .subtract(vector3(1, 2, 3))
  .length();
// distance = #(GetEntityCoords(ped) - vector3(1, 2, 3))
```

The vector always comes first. For `10 / position`, write `vector3(10).divide(position)`.

The client entry also has the named game natives:

- A position is three numbers or one vector.
- Out parameters are not passed. They come back after the result.
- Natives return and accept an `AmericasmEntity`. Shims such as `GetEntityCoords` only know the numbers from other shims such as `PlayerPedId`, so passing them a native's handle is a type error.

#### Exports

To type the exports of a resource, extend `AmericasmExports`. In a file with an `import` or `export`, put the interface inside `declare global`. Resources without types are `any`:

```ts
interface AmericasmExports {
  bank: { balance(player: number): number };
}

const balance = exports.bank.balance(source);
```

The types describe AmericasM `v3.2.1-exp.24`.

### Compatibility

Requires TypeScript 5.0 or later. Works with both CommonJS and ES modules, and with every `moduleResolution` from `node10` to `bundler`.

## Development

Requires [Node.js](https://nodejs.org) 26 and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `pnpm dev`        | Compile in watch mode          |
| `pnpm build`      | Build to `dist/`               |
| `pnpm generate`   | Generate types from AmericasM  |
| `pnpm test`       | Build and run the tests        |
| `pnpm lint`       | Lint with ESLint               |
| `pnpm lint:fix`   | Lint and fix with ESLint       |
| `pnpm format`     | Check formatting with Prettier |
| `pnpm format:fix` | Fix formatting with Prettier   |

The scripting functions and named natives come from a pinned AmericasM release. To move to a newer one, change `AMERICASM_TAG` in [scripts/americasm.mjs](scripts/americasm.mjs) and run `pnpm generate`.

Releases are managed with [Changesets](https://github.com/changesets/changesets): add one with `pnpm changeset` for every change that should land in a release.

## Credits

Parts of the types come from the AmericasM SDK, which takes the named natives from the GTA VI NativeDB. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
