/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- a reply that no project declared is free-form */

/*
 * The client's part of `shared/mergeable.d.ts`: the NUI callbacks and messages that projects
 * declare, and what reads them. Written by hand, for the same reason;
 * `scripts/generate/exceptions.mts` records the signatures that the functions have in sdk.json.
 */

// Events

// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- gives client scripts their side's events
interface AmericasmSideEvents extends AmericasmClientEvents {}

// Exports

/**
 * Registers an export with `exports('name', fn)`, or calls the export of another resource with
 * `exports['resource'].name(...)`. A call raises a Lua error when the resource is not running,
 * has no export of that name, or the export fails.
 */
declare const exports: AmericasmExportsRegistrar & AmericasmSideExports<AmericasmClientExports>;

// NUI callbacks

/**
 * The NUI callbacks that a project knows, by name: `payload` is what the page sends and the handler
 * gets as `data`, `reply` is what the handler passes to `cb`. Add yours in a `.d.ts` file that the
 * client scripts and the page both include, so the two sides agree. Callbacks of other resources
 * share the names, so prefix yours (e.g. `shop:buy`). Pass your callbacks through
 * `AmericasmDefineNuiCallbacks`, so each entry is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmNuiCallbacks {}

/**
 * Checks the callbacks you add to `AmericasmNuiCallbacks`, and gives them back: an entry has only
 * `payload` and `reply`, and `payload` is an object, or TypeScript reports the callback. Extend the
 * interface with it:
 *
 * ```ts
 * interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{
 *   'shop:buy': { payload: { item: string }; reply: { ok: boolean } };
 * }> {}
 * ```
 */
type AmericasmDefineNuiCallbacks<
  Callbacks extends {
    [Name in keyof Callbacks]: { payload?: object; reply?: unknown } & AmericasmExact<
      Callbacks[Name],
      'payload' | 'reply'
    >;
  }
> = Callbacks;

/** The name of a known NUI callback, or any other name. */
type AmericasmNuiCallbackName = keyof AmericasmNuiCallbacks | (string & {});

/** The `payload` of a known NUI callback, or any table for another name. */
type AmericasmNuiPayload<Name extends string> = Name extends keyof AmericasmNuiCallbacks
  ? AmericasmNuiCallbacks[Name] extends { payload: infer Payload }
    ? Payload
    : Record<string, never>
  : Record<string, unknown>;

/** The `reply` of a known NUI callback, or any value for another name. */
type AmericasmNuiReplyValue<Name extends string> = Name extends keyof AmericasmNuiCallbacks
  ? AmericasmNuiCallbacks[Name] extends { reply: infer Reply }
    ? Reply
    : any
  : any;

/** The `cb` of a NUI callback handler. It takes no argument when the reply may be `nil`. */
type AmericasmNuiReplyCallback<Reply> = undefined extends Reply
  ? (this: void, reply?: Reply) => void
  : (this: void, reply: Reply) => void;

/**
 * Registers a client Lua handler invoked when this resource's sandboxed NUI page or one of its DUI
 * pages posts a callback. `RegisterUiCallback` is the same function (drained <= 8/tick inside the
 * client tick watchdog budget; auto-disposed on stop/restart).
 * @param name Callback identifier (`[a-zA-Z0-9_:-]`, 1..=64 bytes).
 * @param handler Lua handler receiving the parsed JSON payload and the reply callback `cb(table)`.
 * Call `cb` once, now or later (for example after a server reply); the page's `fetch` waits for it.
 * If `cb` is never called, the page gets `{}` once `cb` is collected. With callback strict mode on
 * (the default, `[nui] callback_strict_mode`), only this resource's own page can call it; other
 * pages get HTTP 403 with an empty body.
 */
declare function RegisterNUICallback<Name extends AmericasmNuiCallbackName>(
  this: void,
  name: Name,
  handler: (
    this: void,
    data: AmericasmNuiPayload<Name>,
    cb: AmericasmNuiReplyCallback<AmericasmNuiReplyValue<Name>>
  ) => void
): boolean;

// NUI messages

/**
 * The messages that a project's client scripts send to its pages, by type: each entry is the `data`
 * of its message, which `SendNUIMessage` and `SendLoadingScreenMessage` send as `{ type, data }`, a
 * client script encodes as JSON for `SendDuiMessage`, and the NUI page, DUI page or loading screen
 * gets unchanged as a `message` event's `data`. Use `undefined` for a message without `data`. Add
 * yours in a `.d.ts` file that the client scripts and the pages all include, so the sides agree.
 * Pass your messages through `AmericasmDefineNuiMessages`, so each entry is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmNuiMessages {}

/**
 * Checks the messages you add to `AmericasmNuiMessages`, and gives them back: no message's `data`
 * can be a function, or TypeScript reports the message. Extend the interface with it:
 *
 * ```ts
 * interface AmericasmNuiMessages extends AmericasmDefineNuiMessages<{
 *   'hud:update': { speed: number };
 *   'hud:hide': undefined;
 * }> {}
 * ```
 */
type AmericasmDefineNuiMessages<
  Messages extends {
    [Type in keyof Messages]: AmericasmNotFunction<
      Messages[Type],
      "A message's `data` can't be a function"
    >;
  }
> = Messages;

/**
 * A known message as `{ type, data }`, or any table while `AmericasmNuiMessages` is empty. `data`
 * may be left out when its entry can be `undefined`.
 */
type AmericasmNuiMessage = [keyof AmericasmNuiMessages] extends [never]
  ? Record<string, unknown>
  : {
      [Type in keyof AmericasmNuiMessages]: undefined extends AmericasmNuiMessages[Type]
        ? { type: Type; data?: AmericasmNuiMessages[Type] }
        : { type: Type; data: AmericasmNuiMessages[Type] };
    }[keyof AmericasmNuiMessages];

/**
 * Sends a bounded JSON message (table or JSON object string, <= 1 MiB) to this resource's mounted
 * WebView2 NUI iframe (requires `capabilities.nui = true` for `api_version >= 2`).
 * @param message Lua table serialized to JSON or pre-encoded JSON object/array string.
 */
declare function SendNUIMessage(this: void, message: AmericasmNuiMessage | string): boolean;

/**
 * Sends a JSON message (table or JSON object/array string, <= 1 MiB) to the server's loading
 * screen page (a resource's `[nui].loadscreen`) while it is up. Any client resource may call it.
 * @param message Lua table serialized to JSON or pre-encoded JSON object/array string.
 */
declare function SendLoadingScreenMessage(
  this: void,
  message: AmericasmNuiMessage | string
): boolean;
