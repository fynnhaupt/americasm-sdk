# @americasm-sdk/ts-types

TypeScript type definitions for [AmericasM](https://github.com/Vonsek/AmericasM). Types only: the package contains no runtime code.

Compiling to Lua with [TypeScriptToLua](https://typescripttolua.github.io)? Use [`@americasm-sdk/ts2lua-types`](https://www.npmjs.com/package/@americasm-sdk/ts2lua-types) instead.

## Installation

```sh
pnpm add -D @americasm-sdk/ts-types typescript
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
    "types": ["@americasm-sdk/ts-types"]
  }
}
```

The declarations are global, so your scripts use them without an import.

## License

[MIT](LICENSE)
