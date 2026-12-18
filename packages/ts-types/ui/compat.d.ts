/// <reference lib="dom" />

// The global that the page script of the `americasm-compat-fivem` resource adds: `pageGlobals` in
// sdk.json.

/**
 * Returns the name of the resource that owns this page, read from the page's path. With the script
 * loaded, a `fetch` or `XMLHttpRequest` POST to `https://<resource>/<callback>` calls the handler
 * from `RegisterNUICallback`. A call that never reaches a handler gets a response with the status
 * of its refused reply and an empty body.
 */
declare function GetParentResourceName(): string;
