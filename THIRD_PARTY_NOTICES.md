# Third-party notices

## AmericasM SDK

The scripting functions, their descriptions and the built-in events come from the [AmericasM SDK](https://github.com/Vonsek/AmericasM/tree/main/sdk), converted to TypeScriptToLua declarations. The compat types describe the [`americasm-compat-fivem`](https://github.com/Vonsek/AmericasM/tree/main/resources/americasm-compat-fivem) resource of the same project.

```text
MIT License

Copyright (c) 2026 AmericasM Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## GTA VI NativeDB (ScriptHook VI)

The names, hashes and parameter types of the named natives in `client/lua/compat` come from the AmericasM SDK. AmericasM names the GTA VI NativeDB from [ScriptHook VI](https://github.com/modpapi/scripthook-vi) (`nativedb/db/1794606036/natives.json`) as their source, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- Changed by AmericasM: names turned into PascalCase, types simplified, and natives without a name or with unsized pointer parameters left out.
- Changed here: converted to TypeScriptToLua declarations, with extra signatures for vectors. Natives whose name AmericasM or compat already uses are left out.

## Kerosene

AmericasM credits the names and parameters of three fuel natives in `client/lua/compat` to [Kerosene](https://github.com/ACDevkit/Kerosene): `GetVehiclePetrolCapacityAndLevel`, `SetPetrolLevelFraction` and `SetMinPetrolLevelFraction`.

```text
MIT License

Copyright (c) 2026 ACDevkit and the Kerosene contributors (https://github.com/ACDevkit/Kerosene, https://kerosene.gg)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
