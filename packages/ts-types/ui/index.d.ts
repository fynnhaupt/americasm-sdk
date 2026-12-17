/// <reference lib="dom" />

// The messages between a page and its resource. sdk.json only describes the Lua side of them.

// Callbacks

/**
 * Calls the handler that a client script registered with `RegisterNUICallback`. Send it with
 * `parent.postMessage(message, 'https://americasm-nui.local')`. NUI pages, DUI pages and loading
 * screens can send it. A message over 64 KiB gets no reply.
 */
interface AmericasmNuiCallback<Payload extends object = object> {
  /** Name of the callback: 1 to 64 letters, digits, `_`, `:` or `-`. */
  callback: string;
  /** Number that comes back in the reply, so the page can tell replies apart. 0 by default. */
  reqId?: number;
  /**
   * JSON object or array for the handler, `{}` by default. Any other value reaches the handler as
   * `{}`.
   */
  payload?: Payload;
  /**
   * Name of another resource whose callback to call. By default, the call goes to the resource of the
   * page. The other resource has to set `callback_strict_mode = false`, or the call is refused.
   */
  target?: string;
}

/**
 * The answer to an `AmericasmNuiCallback`, sent to the page as a `message` event. Check that
 * `event.source === window.parent` before using it. Pages that load the script of
 * `americasm-compat-fivem` never see it, because the script takes every reply for its `fetch`.
 */
type AmericasmNuiReply<Data extends object = Record<string, unknown>> = {
  __nuiReply: true;
  /** The `reqId` of the callback this answers. */
  reqId: number;
} & (
  | {
      ok: true;
      /**
       * What the handler passed to `cb`, otherwise what it returned. A string, number or boolean
       * arrives as `{ result: value }`, and `nil` as `{}`. The handler may call `cb` after it
       * returns: the reply waits for it, up to 60 seconds. If `cb` is never called, `{}` arrives once
       * Lua collects it.
       */
      data: Data;
    }
  | {
      /** The callback failed. */
      ok: false;
      empty?: undefined;
      /** Describes the error, when AmericasM gives one. */
      data: unknown;
    }
  | {
      /** The call was refused, so no handler ran. */
      ok: false;
      empty: true;
      /**
       * 403 when the `target` only lets its own page call its callbacks, 404 when the callback doesn't
       * exist or the `target` isn't running, 503 when too many calls wait for a reply.
       */
      status: 403 | 404 | 503;
      data: null;
    }
);

// Loading screen

/** The progress of the join, sent to a loading screen when it changes and once a second. */
interface AmericasmLoadingMessage {
  type: 'americasm:loading';
  stage: 'resources' | 'world' | 'spawn' | 'done';
  /** Description of the stage. */
  text: string;
  /** Overall progress, 0 to 1. */
  fraction: number;
  /** Seconds since the page opened. */
  elapsed: number;
  done: boolean;
}

/**
 * The same progress in the shape that many existing loading screens read, sent together with
 * `AmericasmLoadingMessage`.
 */
interface AmericasmLoadProgressMessage {
  eventName: 'loadProgress';
  /** Overall progress, 0 to 1. */
  loadFraction: number;
}
