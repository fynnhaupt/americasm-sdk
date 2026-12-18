---
'@americasm-sdk/tstl-types': minor
'@americasm-sdk/ts-types': minor
---

Add the opt-in entry `server/mysql` for server scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. It types the exports `oxmysql`, `mysql-async` and `ghmattimysql`, such as `exports.oxmysql.query(sql, params, callback)`.

- `tstl-types`: also declares the `MySQL` global, and every form of the exports, including `Sync` forms such as `exports.oxmysql.querySync`.
- `ts-types`: only the forms that answer with a callback, which AmericasM's modding guide tells Node scripts to use.
