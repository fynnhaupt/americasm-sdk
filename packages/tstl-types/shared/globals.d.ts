/// <reference types="./functions" />

// The globals that only shared scripts get. The client and server declare their own, so their
// entries reference `functions.d.ts` and never this file.

/**
 * Registers an export with `exports('name', fn)`, or calls the export of another resource with
 * `exports['resource'].name(...)`. A shared script runs on both sides, so it can only call the
 * exports in `AmericasmSharedExports`. Not in sdk.json: it follows AmericasM's modding guide.
 */
declare const exports: AmericasmExportsRegistrar & AmericasmSharedExports;
