/// <reference lib="dom" />

// The global that the page script of the `americasm-compat-fivem` resource adds.

/**
 * Returns the name of the resource that owns this page. With the script loaded,
 * `fetch` to `https://<resource>/<callback>` calls the handler from `RegisterNUICallback`, except on
 * DUI pages, where it times out.
 */
declare function GetParentResourceName(): string;
