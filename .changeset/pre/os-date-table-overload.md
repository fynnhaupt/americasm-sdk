---
'@americasm-sdk/tstl-types': patch
---

`os.date('!*t')` now returns the date table, `LuaDateInfoResult`, as `os.date('*t')` does, instead of `string`.
