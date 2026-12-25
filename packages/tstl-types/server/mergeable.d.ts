/// <reference types="./functions" />

// The server's part of `shared/mergeable.d.ts`, written by hand.

// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- gives server scripts their side's events
interface AmericasmSideEvents extends AmericasmServerEvents {}

/**
 * Registers an export with `exports('name', fn)`, or calls the export of another resource with
 * `exports['resource'].name(...)`. A call raises a Lua error when the resource is not running,
 * has no export of that name, or the export fails.
 */
declare const exports: AmericasmExportsRegistrar & AmericasmSideExports<AmericasmServerExports>;
