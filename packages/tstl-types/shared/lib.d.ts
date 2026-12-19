/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- callback arguments and results are free-form */

/*
 * The `lib` global of AmericasM 3.7.1, from the `lib` entry of `imports` in sdk.json, with its
 * namespaces `lib.callback`, `lib.zones`, `lib.target` and `zone`. `AmericasmLibFunctions` is a
 * helper type that sdk.json names but doesn't define: it follows the entry's `typesFile`,
 * `sdk/typescript/lib.d.ts` at v3.7.1, until https://github.com/Vonsek/AmericasM/issues/322.
 *
 * A resource gets `lib` by importing `@americasm-lib/init.lua`; without it, `lib` is nil at
 * runtime. The import also installs the global `require`, declared at the end after
 * `resources/americasm-lib/init.lua` at v3.7.1, which sdk.json doesn't describe (see docs/decisions/0011).
 */

/** Callbacks between the client and the server, as `lib.callback`. */
interface AmericasmLibCallback {
  /** Server only. Answers the callback `name` that clients send, with what `handler` returns. */
  register(
    this: void,
    name: string,
    handler: (this: void, source: number, ...args: any[]) => any
  ): void;
  /**
   * Client only. Sends the callback `name` to the server with `args` and waits up to 10 seconds
   * for the answer, so call it inside a thread. Returns the answer and `true`, or `undefined` and
   * the error, such as `"server busy"`. A number after `name` reaches the server as the first
   * argument, not as a timeout: use `awaitWithTimeout` for that.
   */
  await(
    this: void,
    name: string,
    ...args: any[]
  ): LuaMultiReturn<[any, true] | [undefined, string]>;
  /**
   * Client only. The same as `await`, but waits up to `timeoutMs` milliseconds, or 10 seconds
   * when it is `undefined`.
   */
  awaitWithTimeout(
    this: void,
    name: string,
    timeoutMs: number | undefined,
    ...args: any[]
  ): LuaMultiReturn<[any, true] | [undefined, string]>;
  /** Client only. Sends the callback `name` to the server and passes the answer to `callback`. */
  trigger(
    this: void,
    name: string,
    callback: (this: void, ...args: any[]) => void,
    ...args: any[]
  ): void;
}

/** A zone that `lib.zones` created. Call its methods with a colon, such as `zone:contains(...)`. */
interface AmericasmZoneHandle {
  /** Id of the zone. */
  readonly id: number;
  /** Shape of the zone. */
  readonly kind: 'sphere' | 'box' | 'poly';
  /** Whether the point lies inside the zone. */
  contains(x: number, y: number, z: number): boolean;
  /**
   * Removes the zone, and runs its `onExit` if the player was inside. Returns `false` if the zone
   * was removed already.
   */
  remove(): boolean;
}

/** Areas that run handlers when the player enters, stays in or leaves them, as `lib.zones`. */
interface AmericasmLibZones {
  /** Creates a zone around a point. */
  sphere(this: void, opts: Record<string, unknown>): AmericasmZoneHandle;
  /** Creates a box-shaped zone. */
  box(this: void, opts: Record<string, unknown>): AmericasmZoneHandle;
  /** Creates a zone from a polygon. */
  poly(this: void, opts: Record<string, unknown>): AmericasmZoneHandle;
  /**
   * Runs the enter, inside and exit handlers for a point, the player's position when left out,
   * and returns the zones that contain it.
   */
  step(this: void, x?: number, y?: number, z?: number): AmericasmZoneHandle[];
  /** The same as `step`. */
  tick(this: void, x?: number, y?: number, z?: number): AmericasmZoneHandle[];
  /** Returns the zones that contain the point, without running a handler. */
  queryPoint(this: void, x: number, y: number, z: number): AmericasmZoneHandle[];
  /** Number of zones that exist. */
  count(this: void): number;
  /** The zones that exist, by id. */
  getActive(this: void): LuaTable<number, AmericasmZoneHandle>;
  /** Removes every zone. */
  clear(this: void): void;
}

/** Points in the world that offer the player options, as `lib.target`. */
interface AmericasmLibTarget {
  /** Adds a target around a point and returns its id. */
  addSphereZone(this: void, opts: Record<string, unknown>): number;
  /** Adds a box-shaped target and returns its id. */
  addBoxZone(this: void, opts: Record<string, unknown>): number;
  /** Adds a target at a point and returns its id. */
  addLocalPoint(this: void, opts: Record<string, unknown>): number;
  /** Removes a target by its id. */
  removeZone(this: void, id: number): boolean;
  /** Checks the targets against a position, the player's when left out. */
  step(
    this: void,
    px?: number,
    py?: number,
    pz?: number
  ): LuaMultiReturn<
    [Record<string, unknown> | undefined, number | undefined, Record<string, unknown> | undefined]
  >;
  /** The targets, by id. */
  getZones(this: void): LuaTable<number, Record<string, unknown>>;
  /** Removes every target. */
  clear(this: void): void;
}

/** A group of `lib` helpers that sdk.json doesn't describe one by one. */
type AmericasmLibFunctions = Record<string, (this: void, ...args: any[]) => any>;

/**
 * Helpers that `@americasm-lib/init.lua` adds to a resource: callbacks, zones, target points,
 * notifications, text UI, context menus, progress bars, skill checks, input dialogs, blips and
 * markers.
 */
interface AmericasmLib {
  /** Version of `lib`. */
  readonly version: string;
  /** Callbacks between the client and the server. */
  readonly callback: AmericasmLibCallback;
  /** Areas that react when the player enters or leaves them. */
  readonly zones: AmericasmLibZones;
  /** Points in the world that offer the player options. */
  readonly target: AmericasmLibTarget;
  /** Math helpers. */
  readonly math: AmericasmLibFunctions;
  /** Table helpers. */
  readonly table: AmericasmLibFunctions;
  /** A cache of values by key. */
  readonly cache: Record<string, unknown>;
  /** Map blips. */
  readonly blips: AmericasmLibFunctions;
  /** Markers drawn in the world. */
  readonly markers: AmericasmLibFunctions;
  /** Shows a notification, given as text or as a table of options, to the player `target`. */
  notify(this: void, optsOrText: string | Record<string, unknown>, target?: number): boolean;
  /** Shows a hint on screen until `hideTextUI`. */
  showTextUI(this: void, text: string, opts?: Record<string, unknown>): boolean;
  /** Hides the hint of `showTextUI`. */
  hideTextUI(this: void): boolean;
  /** Whether a hint of `showTextUI` is shown, and its text. */
  isTextUIOpen(this: void): LuaMultiReturn<[boolean, string | undefined]>;
  /** Registers a context menu, for `showContext`. */
  registerContext(this: void, context: Record<string, unknown>): boolean;
  /** Opens the registered context menu `id`. */
  showContext(this: void, id: string): boolean;
  /** Closes the open context menu. */
  hideContext(this: void, invokeExit?: boolean): boolean;
  /** Id of the open context menu. */
  getOpenContextMenu(this: void): string | undefined;
  /** Shows a progress bar and returns its id. */
  progressBar(this: void, opts: Record<string, unknown>): number;
  /** Whether a progress bar is shown. */
  progressActive(this: void): boolean;
  /** Cancels the progress bar. */
  cancelProgress(this: void): boolean;
  /** Starts a skill check, passes whether the player passed to `cb`, and returns its id. */
  skillCheck(
    this: void,
    difficulty: string | Record<string, unknown>,
    inputs?: Record<string, unknown> | ((this: void, passed: boolean) => void),
    cb?: (this: void, passed: boolean) => void
  ): number;
  /** Whether a skill check runs. */
  skillCheckActive(this: void): boolean;
  /** Cancels the skill check. */
  cancelSkillCheck(this: void): boolean;
  /**
   * Opens a dialog with one input per row and returns its id. The values the player enters reach
   * the callback, given directly or in the options.
   */
  inputDialog(
    this: void,
    heading: string,
    rows: Record<string, unknown>[],
    optsOrCb?: Record<string, unknown> | ((this: void, values: any[] | undefined) => void)
  ): number;
  /** Closes the input dialog. */
  closeInputDialog(this: void): boolean;
}

/**
 * Helpers for callbacks, zones, targets and on-screen UI. Exists only when the resource imports
 * `@americasm-lib/init.lua`, on any side.
 */
declare const lib: AmericasmLib;

/**
 * Runs a Lua module of this resource once and returns what it returns, or true when it returns
 * nil; later calls with the same name return the same value. Dots in the name become folders, so
 * `require('modules.utils')` runs `modules/utils.lua`. The sandbox has no `require` of its own:
 * `@americasm-lib/init.lua` installs this one.
 */
declare function require(this: void, modname: string): any;
