/// <reference types="./functions" />
/// <reference types="./runtime" />

/* eslint-disable @typescript-eslint/no-explicit-any -- state and JSON values are free-form */

/*
 * The globals that the americasm-compat-fivem resource installs on both sides: the `shared`
 * entries of `compat.functions` in https://americasm.tech/api/v1/3.7.0.json. The helper types they
 * name, such as `AmericasmCompat`, follow the type file that `compat.typesFiles` links for 3.7.0,
 * until sdk.json defines them (https://github.com/Vonsek/AmericasM/issues/322; see decision 0007).
 *
 * Without the resource, all of them are nil at runtime. `server/compat` and `client/compat` build
 * on this file.
 */

/**
 * The `Compat` table of `americasm-compat-fivem`, with the members its README describes. Extend
 * the interface to type other members.
 */
interface AmericasmCompat {
  /** Version of the compat resource. */
  readonly version: string;
  /** Name of the resource that loaded compat. */
  readonly resource: string;
  /** True on the server, false on the client. */
  readonly IS_SERVER: boolean;
  /** The values that `SetEntityOrphanMode` takes. */
  readonly EntityOrphanMode: {
    readonly DeleteWhenNotRelevant: 0;
    readonly DeleteOnOwnerDisconnect: 1;
    readonly KeepEntity: 2;
  };
  /** `GlobalState`, with `get` and `set`. */
  readonly GlobalState: AmericasmCompatStateBag;
  /**
   * Sets every compat global that isn't set yet and returns the names it set. Call it once when
   * the resource starts; resources that compat converted call it themselves.
   */
  InstallGlobals(this: void): string[];
  /** Registers a chat command. Returns whether it could. */
  RegisterCommand(
    this: void,
    name: string,
    handler: (this: void, source: number, args: string[], rawCommand: string) => void,
    isRestricted?: boolean
  ): boolean;
  /** Starts a thread and returns whether it could. */
  CreateThread(this: void, handler: (this: void) => void): boolean;
  /** The same as the global `Wait`. */
  Wait: typeof Wait;
  /** Runs `handler` after `milliseconds` and returns whether it could schedule it. */
  SetTimeout(this: void, milliseconds: number, handler: (this: void) => void): boolean;
  /** The same as the global `Player`. */
  PlayerState: typeof Player;
  /** The same as the global `Entity`. */
  EntityState: typeof Entity;
  /** The same as the global `GetHashKey`. */
  GetHashKey: typeof GetHashKey;
  /**
   * Calls `exportName` of `resourceName` with `args`. Returns true and its result, or false and
   * what went wrong, instead of raising an error.
   */
  SafeExport(
    this: void,
    resourceName: string,
    exportName: string,
    ...args: any[]
  ): LuaMultiReturn<[isCalled: boolean, result: any]>;
}

/** The compat namespace, with its helpers and settings. */
declare const Compat: AmericasmCompat;

/** A state bag that also offers `get` and `set`. Writing a key sends it to the other side. */
interface AmericasmCompatStateBag extends AmericasmStateBag {
  /** Name of the bag, such as `player:1` or `entity:40`. */
  readonly bagName: string;
  /**
   * Writes `key`; pass `false` as `isReplicated` to keep it on this side. Returns whether it
   * could.
   */
  set(key: string, value: any, isReplicated?: boolean): boolean;
  /** Reads `key`. */
  get(key: string): any;
}

/** Something that has a state bag, as `Player` and `Entity` return. */
interface AmericasmStateful {
  /** The state bag. */
  readonly state: AmericasmCompatStateBag;
}

/** Wraps the state bag of the player with server id `playerId`. */
declare function Player(this: void, playerId: number | string): AmericasmStateful;

/** Wraps the state bag of the entity with network id `netId`. */
declare function Entity(this: void, netId: number | string): AmericasmStateful;

interface AmericasmCitizen {
  /**
   * Waits for `promise` and returns its value, or raises its reason as an error. Only waits inside
   * a thread; elsewhere a promise that hasn't settled yet gives nil right away. Any other value
   * comes back as it is.
   */
  Await: {
    <Value>(this: void, promise: AmericasmPromise<Value>): Value;
    <Value>(this: void, value: Value): Value;
  };
  /** Prints `message`. */
  Trace: (this: void, message: string) => void;
  /** Starts a thread like `CreateThread`, but returns whether it could. */
  CreateThreadNow: (this: void, handler: (this: void) => void) => boolean;
}

/** JSON encoding and decoding, as `json`. */
interface AmericasmJson {
  /**
   * Turns `value` into JSON text, indented by two spaces with `indent`. Raises an error for
   * functions.
   */
  encode(this: void, value: any, options?: { indent?: boolean }): string;
  /** Turns JSON text into a value. Gives nil for invalid text, or raises an error if `isStrict`. */
  decode(this: void, text: string, isStrict?: boolean): any;
}

/** Encodes and decodes JSON. */
declare const json: AmericasmJson;

/** The swizzles of a vector: two to four of its components in any order, such as `xy` or `zyx`. */
type AmericasmSwizzles<Component extends string> = Readonly<
  Record<`${Component}${Component}`, AmericasmVector2> &
    Record<`${Component}${Component}${Component}`, AmericasmVector3> &
    Record<`${Component}${Component}${Component}${Component}`, AmericasmVector4>
>;

/**
 * The Lua operators of a compat vector, so that `a.add(b)` compiles to `a + b`. Mixing sizes gives
 * a vector of the smaller one. Compare vectors with `===`; a template string turns one into text.
 */
interface AmericasmVectorOperators<Vector> {
  add: LuaAdditionMethod<Vector | number, Vector>;
  subtract: LuaSubtractionMethod<Vector | number, Vector>;
  multiply: LuaMultiplicationMethod<Vector | number, Vector>;
  divide: LuaDivisionMethod<Vector | number, Vector>;
  negate: LuaNegationMethod<Vector>;
  /** Length of the vector, as `#vector` in Lua. */
  length: LuaLengthMethod<number>;
  /** The component at `position`, counted from 1. */
  [position: number]: number;
}

// `vector3` in the function types is any table with `x`, `y` and `z`. Only the vectors that compat
// creates have the operators and swizzles below.

/** A two-component vector of compat. */
interface AmericasmVector2
  extends AmericasmVectorOperators<AmericasmVector2>, AmericasmSwizzles<'x' | 'y'> {
  x: number;
  y: number;
}

/** A three-component vector of compat. */
interface AmericasmVector3
  extends AmericasmVectorOperators<AmericasmVector3>, AmericasmSwizzles<'x' | 'y' | 'z'> {
  x: number;
  y: number;
  z: number;
}

/** A four-component vector of compat. */
interface AmericasmVector4
  extends AmericasmVectorOperators<AmericasmVector4>, AmericasmSwizzles<'x' | 'y' | 'z' | 'w'> {
  x: number;
  y: number;
  z: number;
  w: number;
}

/** The components of a new vector, by name or as a list. Missing ones become 0. */
type AmericasmVectorSource = { x?: number; y?: number; z?: number; w?: number } | number[];

/** Creates a vector2. Missing components become 0; a single number sets every component. */
declare function vector2(this: void, x?: number, y?: number): AmericasmVector2;
declare function vector2(this: void, source: AmericasmVectorSource): AmericasmVector2;

/** Creates a vector3. Missing components become 0; a single number sets every component. */
declare function vector3(this: void, x?: number, y?: number, z?: number): AmericasmVector3;
declare function vector3(this: void, source: AmericasmVectorSource): AmericasmVector3;

/** Creates a vector4. Missing components become 0; a single number sets every component. */
declare function vector4(
  this: void,
  x?: number,
  y?: number,
  z?: number,
  w?: number
): AmericasmVector4;
declare function vector4(this: void, source: AmericasmVectorSource): AmericasmVector4;

/** Short name for `vector2`. */
declare const vec2: typeof vector2;

/** Short name for `vector3`. */
declare const vec3: typeof vector3;

/** Short name for `vector4`. */
declare const vec4: typeof vector4;

/** Creates a vector2, vector3 or vector4, depending on how many components it gets. */
declare function vec(this: void, x?: number, y?: number): AmericasmVector2;
declare function vec(this: void, source: AmericasmVectorSource): AmericasmVector2;
declare function vec(this: void, x: number, y: number, z: number): AmericasmVector3;
declare function vec(this: void, x: number, y: number, z: number, w: number): AmericasmVector4;

/** Returns `vector` scaled to a length of 1, or unchanged if its length is 0. */
declare function norm<Vector extends AmericasmVector2 | AmericasmVector3 | AmericasmVector4>(
  this: void,
  vector: Vector
): Vector;

/** A compat promise. Unlike a JavaScript promise, wait for it with `Citizen.Await`. */
interface AmericasmPromise<Value = any> {
  /** Whether it has settled, and how. */
  readonly state: 'pending' | 'fulfilled' | 'rejected';
  /** The value once fulfilled, the reason once rejected, nil before. */
  readonly value: Value | undefined;
  /** Fulfills it with `value`, or with the result of another promise. */
  resolve(value?: Value | AmericasmPromise<Value>): void;
  /** Rejects it with `reason`. */
  reject(reason?: any): void;
  /** Calls `onFulfilled` or `onRejected` once it settles; returns a promise of their result. */
  next<Fulfilled = Value, Rejected = never>(
    onFulfilled?: (this: void, value: Value) => Fulfilled | AmericasmPromise<Fulfilled>,
    onRejected?: (this: void, reason: any) => Rejected | AmericasmPromise<Rejected>
  ): AmericasmPromise<Fulfilled | Rejected>;
}

/** The promise functions, as `promise`. */
interface AmericasmPromiseLibrary {
  /** Creates a promise. Settle it from `executor`, or later with its `resolve` and `reject`. */
  new: <Value = any>(
    this: void,
    executor?: (
      this: void,
      resolve: (this: void, value?: Value | AmericasmPromise<Value>) => void,
      reject: (this: void, reason?: any) => void
    ) => void
  ) => AmericasmPromise<Value>;
  /** Fulfills with all values once each one is fulfilled, or rejects with the first reason. */
  all<Value>(
    this: void,
    list: readonly (Value | AmericasmPromise<Value>)[]
  ): AmericasmPromise<Value[]>;
  all<Values extends readonly unknown[] | []>(
    this: void,
    list: Values
  ): AmericasmPromise<{
    -readonly [Index in keyof Values]: Values[Index] extends AmericasmPromise<infer Value>
      ? Value
      : Values[Index];
  }>;
}

/** Creates and combines compat promises. */
declare const promise: AmericasmPromiseLibrary;

/** Returns true on the server and false on the client. */
declare function IsDuplicityVersion(this: void): boolean;

/**
 * Hashes `name`, ignoring case, into a signed 32-bit number. sdk.json lists it only as a client
 * native; it is declared here because its `joaat` entry is `typeof GetHashKey`.
 */
declare function GetHashKey(this: void, name: string): number;

/** Short name for `GetHashKey`. */
declare const joaat: typeof GetHashKey;

/** Registers the net event `eventName` like `RegisterNetEvent`, and returns whether it could. */
declare function RegisterServerEvent(
  this: void,
  eventName: string,
  handler?: (this: void, ...args: any[]) => void
): boolean;

/** The player id in a bag name such as `player:12`, or 0 if it has none. */
declare function GetPlayerFromStateBagName(this: void, bagName: string): number;

/** The network id in a bag name such as `entity:40`, or 0 if it has none. */
declare function GetEntityFromStateBagName(this: void, bagName: string): number;

/** Reads the convar `name` as a boolean, or `defaultValue` if it isn't set. */
declare function GetConvarBool(this: void, name: string, defaultValue?: boolean): boolean;

/** Name of the game, which is `gta6`. */
declare function GetGameName(this: void): string;
