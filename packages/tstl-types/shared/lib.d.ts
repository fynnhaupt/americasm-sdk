/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- callback arguments and results are free-form */

/*
 * The `lib` global of AmericasM 3.6.3, after the TypeScriptToLua types that
 * https://americasm.tech/api/v1/sdk.json links under `sdk.typescriptToLua`.
 *
 * A resource gets `lib` by importing `@americasm-lib/init.lua`; without it, `lib` is nil at
 * runtime. The same table exists on both sides, but some members only work on one of them.
 */

/** Server callbacks, as `lib.callback`. */
interface AmericasmLibCallback {
  /** Server only. Answers the callback `name` that clients trigger, with what `handler` returns. */
  register(
    this: void,
    name: string,
    handler: (this: void, source: number, ...args: any[]) => any
  ): void;
  /**
   * Client only. Triggers the server callback `name` and waits for its result, so call it from a
   * thread. At runtime it takes no `timeoutMs`: it waits up to 10 seconds, sends every argument
   * after `name` to the server, and returns two values, the result and `true`, or `undefined` and
   * an error (https://github.com/Vonsek/AmericasM/issues/313).
   */
  await(this: void, name: string, timeoutMs?: number, ...args: any[]): any;
  /** Client only. Triggers the server callback `name` and hands its result to `callback`. */
  trigger(
    this: void,
    name: string,
    callback: (this: void, ...args: any[]) => void,
    ...args: any[]
  ): void;
}

/** A zone that `lib.zones` created. */
interface AmericasmZoneHandle {
  /** Zone id. */
  readonly id: number;
  /** Shape of the zone. */
  readonly kind: 'sphere' | 'box' | 'poly';
  /** Whether the point lies inside the zone. */
  contains(x: number, y: number, z: number): boolean;
  /**
   * Removes the zone. At runtime it returns `false` if the zone was already removed, and `true`
   * otherwise (https://github.com/Vonsek/AmericasM/issues/313).
   */
  remove(): void;
}

/** Areas that run callbacks when the player enters, stays in or leaves them, as `lib.zones`. */
interface AmericasmLibZones {
  /** Creates a zone around a point. */
  sphere(this: void, opts: Record<string, unknown>): AmericasmZoneHandle;
  /** Creates a box-shaped zone. */
  box(this: void, opts: Record<string, unknown>): AmericasmZoneHandle;
  /** Creates a zone from a polygon of points. */
  poly(this: void, opts: Record<string, unknown>): AmericasmZoneHandle;
  /**
   * Removes a zone, given by its id or its handle. Missing at runtime, so it is nil: call
   * `remove()` on the zone instead (https://github.com/Vonsek/AmericasM/issues/313).
   */
  remove(this: void, idOrZone: number | AmericasmZoneHandle): void;
  /**
   * Checks the zones against a position, the player's when left out, and runs their callbacks. On
   * the client, `lib` does this on its own every tick. At runtime it returns the zones that hold
   * the position, not a number (https://github.com/Vonsek/AmericasM/issues/313).
   */
  tick(this: void, x?: number, y?: number, z?: number): number;
  /** Number of zones. */
  count(this: void): number;
}

/** Spots in the world that offer the player options to pick, as `lib.target`. */
interface AmericasmLibTarget {
  /** Adds a target around a point and returns its id. */
  addSphereZone(this: void, opts: Record<string, unknown>): number;
  /** Adds a box-shaped target and returns its id. */
  addBoxZone(this: void, opts: Record<string, unknown>): number;
  /** Adds a target at a single point and returns its id. */
  addLocalPoint(this: void, opts: Record<string, unknown>): number;
  /** Removes a target. Returns `false` if there is none with that id. */
  removeZone(this: void, id: number): boolean;
  /**
   * Checks the targets against a position, the player's when left out. Returns the nearest target,
   * its distance and its options. On the client, `lib` does this on its own every tick.
   */
  step(
    this: void,
    px?: number,
    py?: number,
    pz?: number
  ): LuaMultiReturn<
    [Record<string, unknown> | undefined, number | undefined, Record<string, unknown> | undefined]
  >;
  /** All targets, by id. */
  getZones(this: void): LuaTable<number, Record<string, unknown>>;
  /** Removes every target. */
  clear(this: void): void;
}

/** A group of `lib` helpers whose functions aren't described one by one. */
type AmericasmLibFunctions = Record<string, (this: void, ...args: any[]) => any>;

/** Helpers that `@americasm-lib/init.lua` adds to a resource. */
interface AmericasmLib {
  /** Version of `lib`. */
  readonly version: string;
  /** Server callbacks. */
  readonly callback: AmericasmLibCallback;
  /** Areas that react when the player enters or leaves them. */
  readonly zones: AmericasmLibZones;
  /** Spots in the world that offer the player options. */
  readonly target: AmericasmLibTarget;
  /** Math helpers. */
  readonly math: AmericasmLibFunctions;
  /** Table helpers. */
  readonly table: AmericasmLibFunctions;
  /** A cache of values by key. */
  readonly cache: Record<string, unknown>;
  /** Client only. Map blips. */
  readonly blips: AmericasmLibFunctions;
  /** Client only. Markers drawn in the world. */
  readonly markers: AmericasmLibFunctions;
  /**
   * Shows a notification, given as text or as a table with fields such as `title`, `description`,
   * `type` and `duration`. On the server, sends it to the player `target`, or to every player when
   * left out. Returns `false` if there is no text.
   */
  notify(this: void, optsOrText: string | Record<string, unknown>, target?: number): boolean;
  /** Client only. Shows a hint on screen until `hideTextUI`. Returns `false` if `text` is empty. */
  showTextUI(this: void, text: string, opts?: Record<string, unknown>): boolean;
  /** Client only. Hides the hint of `showTextUI`. */
  hideTextUI(this: void): boolean;
  /** Whether a hint of `showTextUI` is shown, and its text. */
  isTextUIOpen(this: void): LuaMultiReturn<[boolean, string | undefined]>;
  /** Registers a context menu under the string field `id` of `context`, for `showContext`. */
  registerContext(this: void, context: Record<string, unknown>): boolean;
  /** Client only. Opens a registered context menu. Returns `false` if there is none with that id. */
  showContext(this: void, id: string): boolean;
  /** Client only. Closes the open context menu, and calls its `onExit` if `invokeExit` is `true`. */
  hideContext(this: void, invokeExit?: boolean): boolean;
  /** Id of the open context menu. */
  getOpenContextMenu(this: void): string | undefined;
  /** Client only. Shows a progress bar and returns its id. */
  progressBar(this: void, opts: Record<string, unknown>): number;
  /** Whether a progress bar is shown. */
  progressActive(this: void): boolean;
  /** Client only. Cancels the progress bar. Returns `false` if none is shown. */
  cancelProgress(this: void): boolean;
  /**
   * Client only. Starts a skill check, with a difficulty such as `'easy'`, `'medium'` or `'hard'`,
   * or one per round, and passes whether the player passed to `cb`. Returns its id.
   */
  skillCheck(
    this: void,
    difficulty: string | Record<string, unknown>,
    inputs?: Record<string, unknown> | ((this: void, passed: boolean) => void),
    cb?: (this: void, passed: boolean) => void
  ): number;
  /** Whether a skill check runs. */
  skillCheckActive(this: void): boolean;
  /** Client only. Cancels the skill check. Returns `false` if none runs. */
  cancelSkillCheck(this: void): boolean;
  /**
   * Client only. Opens a dialog with one input per row and returns its id. The values the player
   * enters reach the callback, given directly or in the options table.
   */
  inputDialog(
    this: void,
    heading: string,
    rows: Record<string, unknown>[],
    optsOrCb?: Record<string, unknown> | ((this: void, values: any[] | undefined) => void)
  ): number;
  /** Client only. Closes the input dialog. Returns `false` if none is open. */
  closeInputDialog(this: void): boolean;
  /** Further helpers of `lib` that aren't described one by one. */
  [name: string]: any;
}

/**
 * Helpers for zones, targets, callbacks and on-screen UI. Not in sdk.json: it follows AmericasM's
 * TypeScriptToLua types. Exists only when the resource imports `@americasm-lib/init.lua`.
 */
declare const lib: AmericasmLib;
