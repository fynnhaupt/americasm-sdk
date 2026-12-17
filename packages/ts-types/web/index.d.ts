/// <reference lib="dom" />

// The messages between a page and its resource. sdk.json only describes the Lua side of them.

// Callbacks

/**
 * Calls the handler that a client script registered with `RegisterNUICallback`. Send it with
 * `parent.postMessage(message, 'https://americasm-nui.local')`. Only NUI pages and loading screens
 * can: AmericasM ignores messages from a DUI page. A message over 64 KiB gets no reply.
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
       * What the handler passed to `cb` before it returned, otherwise what it returned. A string,
       * number or boolean arrives as `{ result: value }`, and `nil` as `{}`. A call to `cb` after
       * the handler returned is lost.
       */
      data: Data;
    }
  | {
      /** The callback failed. */
      ok: false;
      /** Describes the error, when AmericasM gives one. */
      data: unknown;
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
