# Declare the Lua standard library after the sandbox

`tstl-types` declares the Lua 5.4 standard library itself, as AmericasM's sandbox offers it: the libraries that `crates/americasm-script-lua/src/sandbox.rs` loads, minus what it strips, at the tag that `sdk.json` names. It is an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md): `sdk.json` doesn't describe the standard library, and `lua-types`, which every entry used to reference, declares what the sandbox removes, such as `io`, `require` and `os.execute`, in the same files and namespaces as what it keeps, so the missing functions can't be left out.

## Considered options

- Keep `lua-types` and only list the missing functions in the README: scripts that use them pass the type check and fail at runtime.
- Reference only the files of `lua-types` that have no missing function: just five small ones qualify, and their paths are internal, not a public API, so any minor update can break them.
- Wait for `sdk.json` to describe the standard library: the code is tied to the version `sdk.json` names, so it can be followed reproducibly now, as the type files in [0007](0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md).

## Consequences

- Names follow the sandbox. Signatures and doc comments come from `lua-types` 2.15.0, which is MIT, so they are copied with its license notice; doc comments are rewritten only where the sandbox behaves differently, such as `os.clock` or the limits on string patterns, or where `lua-types` describes an older Lua, such as the `__lt` fallback of `__le`. What `lua-types` lacks, such as `warn`, `coroutine.close` and the `lax` arguments of `utf8`, follows the Lua 5.4 reference manual, with doc comments written here.
- `lua-types` is no longer a dependency. A project that still loads it gets duplicate globals and the missing functions back.
- The `lib` opt-in entry declares the global `require` that `@americasm-lib/init.lua` installs, after the same code at the same tag.
- With every `sdk.json` update, the declarations follow `sandbox.rs` and `init.lua` at its new tag.
