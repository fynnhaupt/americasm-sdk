---
'@americasm-sdk/tstl-types': minor
---

Declare the globals of `americasm-compat-fivem` on every side. The new opt-in entries `shared/compat` and `server/compat` declare them for shared and server scripts, such as `Compat`, `json`, `vector3`, `promise`, `msgpack` and `CreateVehicle`. `client/compat` now includes `shared/compat` and adds the client globals it lacked, such as `LocalPlayer`, `PlayerId` and the `Mumble` functions. Add your side's entry to `types` if your resource imports `americasm-compat-fivem`:

```json
"types": ["@americasm-sdk/tstl-types/server", "@americasm-sdk/tstl-types/server/compat"]
```
