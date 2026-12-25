# Declare the Lua standard library after the sandbox

`tstl-types` declares the Lua 5.4 standard library itself, as AmericasM's sandbox offers it: the names that `luaRuntime` in `sdk.json` lists as available. They are written by hand, an exception to [0014](0014-generate-tstl-types-from-sdk-json.md): `sdk.json` has signatures for them, but those of `lua-types` are more precise, with generics, overloads and `LuaMultiReturn`. The package `lua-types` itself, which every entry used to reference, declares what the sandbox removes, such as `io`, `require` and `os.execute`, in the same files and namespaces as what it keeps, so the missing functions can't be left out.

## Considered options

- Keep `lua-types` and only list the missing functions in the README: scripts that use them pass the type check and fail at runtime.
- Reference only the files of `lua-types` that have no missing function: just five small ones qualify, and their paths are internal, not a public API, so any minor update can break them.

## Consequences

- Names follow the sandbox. Signatures and doc comments come from `lua-types` 2.15.0, which is MIT, so they are copied with its license notice; doc comments are rewritten only where the sandbox behaves differently, such as `os.clock` or the limits on string patterns, or where `lua-types` describes an older Lua, such as the `__lt` fallback of `__le`. What `lua-types` lacks, such as `warn`, `coroutine.close` and the `lax` arguments of `utf8`, follows the Lua 5.4 reference manual, with doc comments written here.
- `lua-types` is no longer a dependency. A project that still loads it gets duplicate globals and the missing functions back.
- What AmericasM adds to the libraries, such as `table.wipe` and `string.strsplit`, has doc comments written here, after the notes in `luaRuntime`.
- The generator stops when the names in `core/` and in `luaRuntime` differ. Whoever updates `sdk.json` then changes `core/`. It compares nothing else, so changed signatures and notes in `luaRuntime` have to be read by hand.
- The `lib` opt-in entry declares the global `require` that `@americasm-lib/init.lua` installs.
