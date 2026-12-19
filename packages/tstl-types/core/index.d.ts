/*
 * Signatures and doc comments from lua-types 2.15.0 (https://github.com/TypeScriptToLua/lua-types),
 * except where noted below:
 *
 * MIT License
 *
 * Copyright (c) ark120202
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 * and associated documentation files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or
 * substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 * BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 * DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

/// <reference types="@typescript-to-lua/language-extensions" />
/// <reference types="./global" />
/// <reference types="./metatable" />
/// <reference types="./coroutine" />
/// <reference types="./math" />
/// <reference types="./os" />
/// <reference types="./string" />
/// <reference types="./table" />
/// <reference types="./utf8" />

/*
 * The Lua 5.4 standard library as AmericasM's sandbox offers it to every script, on the client and
 * the server: `crates/americasm-script-lua/src/sandbox.rs` at v3.7.1, the tag that sdk.json names
 * (see docs/decisions/0011). The sandbox loads the base library, `coroutine`, `table`, `string`,
 * `utf8`, `math` and `os`, then removes `io`, `package`, `debug`, `dofile`, `loadfile`, `load`,
 * `require`, `collectgarbage` and `string.dump`, and keeps only `time`, `clock`, `date` and
 * `difftime` of `os`. `setmetatable` and `rawset` refuse `__gc` and `__close`.
 *
 * What lua-types 2.15.0 lacks, `warn`, `coroutine.close` and the `lax` arguments of `utf8`,
 * follows the Lua 5.4 reference manual, with doc comments written here. A doc comment also
 * differs where the sandbox behaves differently, or where lua-types describes an older Lua, such
 * as the `__lt` fallback of `__le`.
 */
