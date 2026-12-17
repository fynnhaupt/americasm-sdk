/// <reference lib="dom" />

// The global that the page script of the `americasm-compat-fivem` resource adds.

/**
 * Returns the name of the resource that owns this page. With the script loaded,
 * `fetch` to `https://<resource>/<callback>` calls the handler from `RegisterNUICallback`. It rejects
 * when no reply arrives within 10 seconds. A refused call resolves with `ok: false`, its status and an
 * empty body.
 */
declare function GetParentResourceName(): string;
