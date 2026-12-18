/// <reference lib="dom" />

// The messages between a page and its resource. sdk.json only describes the Lua side of them.

// Callbacks

/**
 * The NUI callbacks that a project knows, by name: `payload` is what the page sends and the handler
 * gets as `data`, `reply` is what the handler passes to `cb`. Add yours in a `.d.ts` file that the
 * client scripts and the page both include, so the two sides agree. Callbacks of other resources
 * share the names, so prefix yours (e.g. `shop:buy`).
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmNuiCallbacks {}

/** The name of a known NUI callback, or any other name. */
type AmericasmNuiCallbackName = keyof AmericasmNuiCallbacks | (string & {});

/** The `payload` of a known NUI callback, or any JSON object or array for another name. */
type AmericasmNuiPayload<Name extends string> = Name extends keyof AmericasmNuiCallbacks
  ? AmericasmNuiCallbacks[Name] extends { payload: infer Payload }
    ? Payload
    : Record<string, never>
  : object;

/**
 * What the page gets as `data` from a known NUI callback, after AmericasM wraps its `reply`: a
 * string, number or boolean arrives as `{ result: value }`, and `nil` as `{}`. Any object for
 * another name.
 */
type AmericasmNuiReplyData<Name extends string> = Name extends keyof AmericasmNuiCallbacks
  ? AmericasmNuiCallbacks[Name] extends { reply: infer Reply }
    ? Reply extends object
      ? Reply
      : Reply extends null | undefined | void
        ? Record<string, never>
        : { result: Reply }
    : Record<string, unknown>
  : Record<string, unknown>;

/**
 * Calls the handler that a client script registered with `RegisterNUICallback`. Send it with
 * `parent.postMessage(message, 'https://americasm-nui.local')`. NUI pages, DUI pages and loading
 * screens can send it. A message over 64 KiB gets no reply. Pass the name of a callback in
 * `AmericasmNuiCallbacks` to type its `payload`.
 */
type AmericasmNuiCallback<Name extends AmericasmNuiCallbackName = string> = Name extends unknown
  ? {
      /** Name of the callback: 1 to 64 letters, digits, `_`, `:` or `-`. */
      callback: Name;
      /** Number that comes back in the reply, so the page can tell replies apart. 0 by default. */
      reqId?: number;
      /**
       * Name of another resource whose callback to call. By default, the call goes to the resource
       * of the page. The other resource has to set `callback_strict_mode = false`, or the call is
       * refused.
       */
      target?: string;
    } & (Record<string, never> extends AmericasmNuiPayload<Name>
      ? {
          /**
           * JSON object or array for the handler, `{}` by default. Any other value reaches the
           * handler as `{}`.
           */
          payload?: AmericasmNuiPayload<Name>;
        }
      : {
          /** JSON object or array for the handler. Required, because `{}` doesn't fit it. */
          payload: AmericasmNuiPayload<Name>;
        })
  : never;

/**
 * The answer to an `AmericasmNuiCallback`, sent to the page as a `message` event. Check that
 * `event.source === window.parent` before using it. Pages that load the script of
 * `americasm-compat-fivem` never see it, because the script takes every reply for its `fetch`. Pass
 * the name of a callback in `AmericasmNuiCallbacks` to type its `data`.
 */
type AmericasmNuiReply<Name extends AmericasmNuiCallbackName = string> = {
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
      data: AmericasmNuiReplyData<Name>;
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

// Messages

/**
 * The NUI messages that a project knows, by type: each entry is the `data` of its message, which
 * `SendNUIMessage` sends as `{ type, data }` and the page gets unchanged as a `message` event's
 * `data`. Use `undefined` for a message without `data`. Add yours in a `.d.ts` file that the client
 * scripts and the page both include, so the two sides agree.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmNuiMessages {}

/**
 * A known NUI message as `{ type, data }`, or any object while `AmericasmNuiMessages` is empty. `data`
 * may be left out when its entry can be `undefined`.
 */
type AmericasmNuiMessage = [keyof AmericasmNuiMessages] extends [never]
  ? Record<string, unknown>
  : {
      [Type in keyof AmericasmNuiMessages]: undefined extends AmericasmNuiMessages[Type]
        ? { type: Type; data?: AmericasmNuiMessages[Type] }
        : { type: Type; data: AmericasmNuiMessages[Type] };
    }[keyof AmericasmNuiMessages];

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
