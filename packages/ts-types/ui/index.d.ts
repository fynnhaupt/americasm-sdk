/// <reference lib="dom" />

// The messages between a page and its resource: `pageMessages` in sdk.json, and the define types
// that check the callbacks and messages a project declares.

// Define types

/** Forbids every key of `Entry` but `Keys`: each other key must be `never`. */
type AmericasmExact<Entry, Keys extends PropertyKey> = Record<Exclude<keyof Entry, Keys>, never>;

/** `Value`, or `Message` when `Value` is or includes a function, so the check names the rule. */
type AmericasmNotFunction<Value, Message extends string> = [
  Extract<Value, (...args: never[]) => unknown>
] extends [never]
  ? Value
  : Message;

// Callbacks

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
 * A known message as `{ type, data }`, or any object while `AmericasmNuiMessages` is empty. `data`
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
