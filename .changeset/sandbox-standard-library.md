---
'@americasm-sdk/tstl-types': minor
---

Declare the Lua standard library as AmericasM's sandbox offers it, instead of referencing `lua-types`. `io`, `package`, `debug`, `require`, `load`, `loadfile`, `dofile`, `collectgarbage`, `string.dump`, every `os` function but `time`, `clock`, `date` and `difftime`, and the metatable fields `__gc` and `__close` are now type errors, as they fail at runtime. `warn`, `coroutine.close` and the `lax` arguments of `utf8` are new, `utf8.offset` compiles to a plain call, and the `lib` entry declares the global `require` that `@americasm-lib/init.lua` installs.

`lua-types` is no longer a peer dependency. Remove it from your project and from `types`: it clashes with the new declarations.
