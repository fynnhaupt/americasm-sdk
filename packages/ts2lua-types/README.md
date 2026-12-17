# @americasm-sdk/ts2lua-types

Type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts written in TypeScript and compiled to Lua with [TypeScriptToLua](https://typescripttolua.github.io). Types only: the package contains no runtime code.

Not compiling to Lua? Use [`@americasm-sdk/ts-types`](https://www.npmjs.com/package/@americasm-sdk/ts-types) instead.

## Installation

Install the compiler and the Lua types next to this package:

```sh
pnpm add -D @americasm-sdk/ts2lua-types typescript-to-lua lua-types typescript@6.0.2
```

TypeScriptToLua only works with the exact TypeScript version it asks for as a peer dependency. `6.0.2` is the one for `typescript-to-lua` 1.37.5; newer releases may need another.

## Usage

Add the package and the Lua 5.4 standard library to `types` in your `tsconfig.json`:

```json
{
  "$schema": "https://raw.githubusercontent.com/TypeScriptToLua/TypeScriptToLua/master/tsconfig-schema.json",
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "types": ["lua-types/5.4", "@americasm-sdk/ts2lua-types"]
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

AmericasM runs scripts in a sandbox, so some of what `lua-types` declares is `nil` at runtime:

- There is no `require`. Scripts that import other files need `luaBundle`, as above.
- `io`, `package`, `debug`, `load`, `loadfile`, `dofile`, `collectgarbage` and `string.dump` are gone.
- `os` only has `os.time`, `os.clock`, `os.date` and `os.difftime`.

## License

[MIT](LICENSE)
