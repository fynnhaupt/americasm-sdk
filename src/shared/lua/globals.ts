/**
 * The server id of the player behind the event that is being handled, or 0 when there is none.
 */
declare const source: number;

/** A position or direction. */
interface vector3 {
  x: number;
  y: number;
  z: number;
}

interface AmericasmStateBag {
  [key: string]: any;
}

/** The state bag that every side shares. Assigning a key replicates it. */
declare const GlobalState: AmericasmStateBag;

/**
 * The exports of other resources, by resource name. Extend it to type a resource's exports:
 *
 * ```ts
 * interface AmericasmExports {
 *   bank: { balance(player: number): number };
 * }
 * ```
 */
interface AmericasmExports {
  /** Registers an export of this resource. */
  (this: void, name: string, handler: (this: void, ...args: any[]) => any): void;
  [resourceName: string]: any;
}

declare const exports: AmericasmExports;

interface AmericasmCitizen {
  CreateThread: typeof CreateThread;
  SetTimeout: typeof SetTimeout;
  Wait: typeof Wait;
}

/** FiveM-style names for the scheduling functions. */
declare const Citizen: AmericasmCitizen;

/** A clothing or barber shop zone. */
interface AmericasmShopZone {
  id: string;
  name: string;
  kind: string;
  x: number;
  y: number;
  z: number;
  radius: number;
}

/** A notification, shaped as ox_lib's `lib.notify` takes it. */
interface AmericasmNotice {
  title?: string;
  description?: string;
  /** Used when `description` is missing. */
  text?: string;
  /** Used when `description` and `text` are missing. */
  message?: string;
  type?: 'info' | 'inform' | 'success' | 'warning' | 'error';
  /** Milliseconds, 1000 to 30000. */
  duration?: number;
}
