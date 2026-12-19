# Declare Node after the AmericasM host

ts-types declares Node's API itself, in the Node core: a copy of `@types/node` 26.6.12 whose CommonJS globals follow AmericasM's Node host, `americasm-script-node` at the tag that `sdk.json` names. It is an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md): `sdk.json` doesn't describe Node, and `@types/node` declares an `exports` that clashes with AmericasM's, which forced `skipLibCheck` on every project, plus `module`, `__filename` and `__dirname`, which listed scripts don't have because the host runs them through `vm.Script` or as ES modules.

## Considered options

- Keep `@types/node` and `skipLibCheck`: hides every error in a project's declaration files, and the missing globals still type-check.
- Reference only the files of `@types/node` without the CommonJS globals: they share their file with the types of `node:module`, and the paths are internal, so any update can break them.
- Copy `@types/node` 22.x, the oldest major AmericasM accepts: scripts would miss the APIs of the Node they run on; the types describe Node 26 instead.
- Copy `undici-types` too: it declares no global that clashes, so it stays a dependency.

## Consequences

- The `server` types need Node 26 or newer and TypeScript 5.8 or newer, although AmericasM still accepts Node 22.
- `@types/node` is no longer a dependency. A project that still loads it gets the clash and duplicate declarations back.
- The Node core keeps upstream's code, doc comments and MIT license, and ESLint and Prettier skip it. Its `@types/node` version changes only by copying it again; its globals follow the host at every `sdk.json` update.
