---
'@americasm-sdk/tstl-types': major
---

Declare shared exports once in the new `AmericasmSharedExports`. `AmericasmClientExports` and `AmericasmServerExports` now hold only the exports of their own side, and each side's `exports` offers its own together with the shared ones, merged per resource. A shared script's `exports` offers exactly `AmericasmSharedExports`; `AmericasmCommonExports`, `AmericasmIsSameExport` and `AmericasmCommonExportFunctions` are removed.

To move an export that a shared script registers, delete it from both `AmericasmClientExports` and `AmericasmServerExports` and declare it once in `AmericasmSharedExports`. Until you do, shared scripts no longer see it:

```ts
interface AmericasmSharedExports {
  shop: {
    price(this: void, item: string): number;
  };
}
```

The `shared/exports` entry now holds `SafeExport` and `SelfTest` of `americasm-compat-fivem`; `client/exports` and `server/exports` include it.
