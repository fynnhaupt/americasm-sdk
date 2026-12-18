/// <reference lib="dom" />

// The messages between a page and its resource: `pageMessages` in sdk.json.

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
 * Calls the handler that a client script registered with `RegisterNUICallback`. Post it, or its
 * JSON text, to the parent window. NUI pages, DUI pages and loading screens can send it. Pass the
 * name of a callback in `AmericasmNuiCallbacks` to type its `payload`.
 */
type AmericasmNuiCallback<Name extends AmericasmNuiCallbackName = string> = Name extends unknown
  ? {
      /** Name of the callback. */
      callback: Name;
      /** The page's own number for the call, which comes back in the reply. 0 by default. */
      reqId?: number;
      /**
       * Name of another resource whose callback to call, if that resource allows it. By default,
       * the call goes to the resource of the page.
       */
      target?: string;
    } & (Record<string, never> extends AmericasmNuiPayload<Name>
      ? {
          /** What the handler gets as its `data`, `{}` by default. */
          payload?: AmericasmNuiPayload<Name>;
        }
      : {
          /** What the handler gets as its `data`. Required, because `{}` doesn't fit it. */
          payload: AmericasmNuiPayload<Name>;
        })
  : never;

/**
 * The answer to an `AmericasmNuiCallback`, sent to the page as a `message` event. Check that
 * `event.source === window.parent` before using it. On pages that load the script of
 * `americasm-compat-fivem`, the script takes it before any listener of the page and resolves its
 * `fetch` with it. Pass the name of a callback in `AmericasmNuiCallbacks` to type its `data`.
 */
type AmericasmNuiReply<Name extends AmericasmNuiCallbackName = string> = {
  /** Always `true`. */
  __nuiReply: true;
  /** The `reqId` of the callback this answers. */
  reqId: number;
} & (
  | {
      ok: true;
      /** What the handler passed to `cb`. */
      data: AmericasmNuiReplyData<Name>;
    }
  | {
      /** The handler failed, or what it passed to `cb` isn't JSON. */
      ok: false;
      empty?: undefined;
      data: null;
    }
  | {
      /** The call never reached a handler. */
      ok: false;
      /** Always `true`. */
      empty: true;
      /**
       * 403 when the other resource doesn't take callbacks from this page, 404 when the resource or
       * the callback doesn't exist, 503 when too many callbacks are waiting.
       */
      status: 403 | 404 | 503;
      data: null;
    }
);

// Messages

/**
 * The messages of `Messages` as `{ type, data }`, or any object while `Messages` is empty.
 * `data` may be left out when its entry can be `undefined`.
 */
type AmericasmMessageUnion<Messages> = [keyof Messages] extends [never]
  ? Record<string, unknown>
  : {
      [Type in keyof Messages]: undefined extends Messages[Type]
        ? { type: Type; data?: Messages[Type] }
        : { type: Type; data: Messages[Type] };
    }[keyof Messages];

/**
 * The NUI messages that a project knows, by type: each entry is the `data` of its message, which
 * `SendNUIMessage` sends as `{ type, data }` and the page gets unchanged as a `message` event's
 * `data`. Use `undefined` for a message without `data`. Add yours in a `.d.ts` file that the client
 * scripts and the page both include, so the two sides agree.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmNuiMessages {}

/** A known NUI message as `{ type, data }`, or any object while `AmericasmNuiMessages` is empty. */
type AmericasmNuiMessage = AmericasmMessageUnion<AmericasmNuiMessages>;

/**
 * The DUI messages that a project knows, by type: each entry is the `data` of its message, which a
 * client script encodes as JSON for `SendDuiMessage` and the DUI page gets as a `message` event's
 * `data`. Use `undefined` for a message without `data`. Add yours in a `.d.ts` file that the client
 * scripts and the page both include, so the two sides agree.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmDuiMessages {}

/** A known DUI message as `{ type, data }`, or any object while `AmericasmDuiMessages` is empty. */
type AmericasmDuiMessage = AmericasmMessageUnion<AmericasmDuiMessages>;

/**
 * The loading screen messages that a project knows, by type: each entry is the `data` of its
 * message, which `SendLoadingScreenMessage` sends as `{ type, data }` and the loading screen gets
 * unchanged as a `message` event's `data`. Use `undefined` for a message without `data`. Any
 * client resource may send to the loading screen, so add the messages of every resource that does
 * in a `.d.ts` file that those client scripts and the loading screen all include.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmLoadingScreenMessages {}

/**
 * A known loading screen message as `{ type, data }`, or any object while
 * `AmericasmLoadingScreenMessages` is empty.
 */
type AmericasmLoadingScreenMessage = AmericasmMessageUnion<AmericasmLoadingScreenMessages>;

// Loading screen

/** The progress of the join, sent to a loading screen when it changes and once a second. */
interface AmericasmLoadingMessage {
  type: 'americasm:loading';
  stage: 'resources' | 'world' | 'spawn' | 'done';
  /** What the client is doing, to show to the player. */
  text: string;
  /** Progress, 0 to 1. */
  fraction: number;
  /** Seconds since the page opened. */
  elapsed: number;
  /** `true` once the player is in the world. */
  done: boolean;
}

/**
 * The same progress in the shape that many existing loading screens read, sent together with
 * `AmericasmLoadingMessage`.
 */
interface AmericasmLoadProgressMessage {
  eventName: 'loadProgress';
  /** Progress, 0 to 1. */
  loadFraction: number;
}
