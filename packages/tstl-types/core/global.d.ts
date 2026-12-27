// Based on lua-types 2.15.0, under the MIT notice in ./index.d.ts, which names what differs.

/* eslint-disable @typescript-eslint/no-explicit-any -- Lua values are free-form */

/** A coroutine, as `coroutine.create` returns it. */
interface LuaThread {
  readonly __internal__: unique symbol;
}

/** A userdata value. */
interface LuaUserdata {
  readonly __internal__: unique symbol;
}

/**
 * A global variable (not a function) that holds a string containing the running Lua version.
 */
declare const _VERSION: 'Lua 5.4';

/**
 * A global variable (not a function) that holds the global environment. Lua itself does not use
 * this variable; changing its value does not affect any environment, nor vice versa.
 */
declare const _G: typeof globalThis;

/** The environment of the current chunk. */
declare let _ENV: Record<string, any>;

/**
 * Calls error if the value of its argument `v` is false (i.e., nil or false); otherwise, returns
 * all its arguments. In case of error, `message` is the error object; when absent, it defaults to
 * "assertion failed!"
 */
declare function assert<V>(this: void, v: V): Exclude<V, undefined | null | false>;
declare function assert<V, A extends any[]>(
  this: void,
  v: V,
  ...args: A
): LuaMultiReturn<[Exclude<V, undefined | null | false>, ...A]>;

/**
 * Terminates the last protected function called and returns message as the error object.
 * Function error never returns.
 *
 * Usually, error adds some information about the error position at the beginning of the message,
 * if the message is a string. The level argument specifies how to get the error position. With
 * level 1 (the default), the error position is where the error function was called. Level 2
 * points the error to where the function that called error was called; and so on. Passing a level
 * 0 avoids the addition of error position information to the message.
 */
declare function error(this: void, message: string, level?: number): never;

/**
 * If object does not have a metatable, returns nil. Otherwise, if the object's metatable has a
 * __metatable field, returns the associated value. Otherwise, returns the metatable of the given
 * object. The sandbox protects the metatable of strings, so `getmetatable('')` returns
 * `'protected'`.
 */
declare function getmetatable<T>(this: void, object: T): LuaMetatable<T> | undefined;

/**
 * Returns three values (an iterator function, the table t, and 0) so that the construction
 *
 * `for i,v in ipairs(t) do body end`
 *
 * will iterate over the key–value pairs (1,t[1]), (2,t[2]), ..., up to the first nil value.
 */
declare function ipairs<T>(
  this: void,
  t: Record<number, T>
): LuaIterable<LuaMultiReturn<[number, NonNullable<T>]>>;

/**
 * Compiles the text of one of the resource's script files, as `LoadResourceFile` returns it, and
 * gives it back as a function without running it. When it can't, it returns nil and a message.
 *
 * The sandbox only takes the unchanged text of a `.lua` or `.luau` file that `LoadResourceFile`
 * returned to the same resource, or of two such files joined by one newline. It refuses any other
 * text, such as one that the script builds, downloads or saved with `SaveResourceFile`, and compiled
 * Lua. The text is prepared in the same way as the resource's own scripts.
 * @param text The text of the file.
 * @param chunkname The name of the chunk in error messages.
 * @param mode `'t'` for text only, `'bt'` as in Lua, though the sandbox refuses compiled Lua anyway.
 * @param env The table that holds the globals of the chunk.
 */
declare function load(
  this: void,
  text: string,
  chunkname?: string,
  mode?: 't' | 'bt',
  env?: object
): LuaMultiReturn<
  | [chunk: (this: void, ...args: any[]) => LuaMultiReturn<any[]>, message: undefined]
  | [chunk: undefined, message: string]
>;

/**
 * Allows a program to traverse all fields of a table. Its first argument is a table and its
 * second argument is an index in this table. next returns the next index of the table and its
 * associated value. When called with nil as its second argument, next returns an initial index
 * and its associated value. When called with the last index, or with nil in an empty table, next
 * returns nil. If the second argument is absent, then it is interpreted as nil. In particular, you
 * can use next(t) to check whether a table is empty.
 *
 * The order in which the indices are enumerated is not specified, even for numeric indices. (To
 * traverse a table in numerical order, use a numerical for.)
 *
 * The behavior of next is undefined if, during the traversal, you assign any value to a
 * non-existent field in the table. You may however modify existing fields. In particular, you may
 * clear existing fields.
 */
declare function next(this: void, table: object, index?: any): LuaMultiReturn<[any, any] | []>;

/**
 * If t has a metamethod __pairs, calls it with t as argument and returns the first three results
 * from the call. Otherwise, returns three values: the next function, the table t, and nil, so that
 * the construction
 *
 * `for k,v in pairs(t) do body end`
 *
 * will iterate over all key–value pairs of table t.
 *
 * See function next for the caveats of modifying the table during its traversal.
 */
declare function pairs<TKey extends AnyNotNil, TValue>(
  this: void,
  t: LuaTable<TKey, TValue>
): LuaIterable<LuaMultiReturn<[TKey, NonNullable<TValue>]>>;
declare function pairs<T>(
  this: void,
  t: T
): LuaIterable<LuaMultiReturn<[keyof T, NonNullable<T[keyof T]>]>>;

/**
 * Calls function f with the given arguments in protected mode. This means that any error inside f
 * is not propagated; instead, pcall catches the error and returns a status code. Its first result
 * is the status code (a boolean), which is true if the call succeeds without errors. In such case,
 * pcall also returns all results from the call, after this first result. In case of any error,
 * pcall returns false plus the error message.
 */
declare function pcall<This, Args extends any[], R>(
  this: void,
  f: (this: This, ...args: Args) => R,
  context: This,
  ...args: Args
): LuaMultiReturn<[true, R] | [false, string]>;
declare function pcall<A extends any[], R>(
  this: void,
  f: (this: void, ...args: A) => R,
  ...args: A
): LuaMultiReturn<[true, R] | [false, string]>;

/**
 * Receives any number of arguments and prints their values to stdout, using the tostring function
 * to convert each argument to a string. print is not intended for formatted output, but only as a
 * quick way to show a value, for instance for debugging. For complete control over the output,
 * use string.format.
 */
declare function print(this: void, ...args: any[]): void;

/** Checks whether v1 is equal to v2, without invoking the __eq metamethod. Returns a boolean. */
declare function rawequal<T>(this: void, v1: T, v2: T): boolean;

/**
 * Gets the real value of table[index], without invoking the __index metamethod. table must be a
 * table; index may be any value.
 */
declare function rawget<T extends object, K extends keyof T>(this: void, table: T, index: K): T[K];

/**
 * Returns the length of the object v, which must be a table or a string, without invoking the
 * __len metamethod. Returns an integer.
 */
declare function rawlen(this: void, v: object | string): number;

/**
 * Sets the real value of table[index] to value, without invoking the __newindex metamethod. table
 * must be a table, index any value different from nil and NaN, and value any Lua value. The
 * sandbox refuses `__gc` and `__close` on a table used as a metatable.
 *
 * This function returns table.
 */
declare function rawset<T extends object, K extends keyof T>(
  this: void,
  table: T,
  index: K,
  value: T[K]
): T;

/**
 * If index is a number, returns all arguments after argument number index; a negative number
 * indexes from the end (-1 is the last argument). Otherwise, index must be the string "#", and
 * select returns the total number of extra arguments it received.
 */
declare function select<T>(this: void, index: number, ...args: T[]): LuaMultiReturn<T[]>;
declare function select<T>(this: void, index: '#', ...args: T[]): number;

/**
 * Sets the metatable for the given table. If metatable is nil, removes the metatable of the given
 * table. If the original metatable has a __metatable field, raises an error. The sandbox raises
 * an error for a metatable with `__gc` or `__close`.
 *
 * This function returns table.
 */
declare function setmetatable<
  T extends object,
  TIndex extends object | ((this: T, key: any) => any) | undefined = undefined
>(
  this: void,
  table: T,
  metatable?: LuaMetatable<T, TIndex> | null
): TIndex extends (this: T, key: infer TKey) => infer TValue
  ? T & { [K in TKey & string]: TValue }
  : TIndex extends object
    ? T & TIndex
    : T;

/**
 * When called with no base, tonumber tries to convert its argument to a number. If the argument
 * is already a number or a string convertible to a number, then tonumber returns this number;
 * otherwise, it returns nil.
 *
 * The conversion of strings can result in integers or floats, according to the lexical
 * conventions of Lua. (The string may have leading and trailing spaces and a sign.)
 *
 * When called with base, then e must be a string to be interpreted as an integer numeral in that
 * base. The base may be any integer between 2 and 36, inclusive. In bases above 10, the letter 'A'
 * (in either upper or lower case) represents 10, 'B' represents 11, and so forth, with 'Z'
 * representing 35. If the string e is not a valid numeral in the given base, the function returns
 * nil.
 */
declare function tonumber(this: void, e: any, base?: number): number | undefined;

/**
 * Receives a value of any type and converts it to a string in a human-readable format. (For
 * complete control of how numbers are converted, use string.format.)
 *
 * If the metatable of v has a __tostring field, then tostring calls the corresponding value with v
 * as argument, and uses the result of the call as its result.
 */
declare function tostring(this: void, v: any): string;

/** Returns the type of its only argument, coded as a string. */
declare function type(
  this: void,
  v: any
): 'nil' | 'number' | 'string' | 'boolean' | 'table' | 'function' | 'thread' | 'userdata';

/**
 * Emits a warning made of all its arguments, which must be strings, concatenated. A message that
 * starts with `@` is a control message: `@on` and `@off` turn warnings on and off.
 */
declare function warn(this: void, message: string, ...messages: string[]): void;

/**
 * This function is similar to pcall, except that it sets a new message handler msgh.
 */
declare function xpcall<This, Args extends any[], R, E>(
  this: void,
  f: (this: This, ...args: Args) => R,
  msgh: (this: void, err: any) => E,
  context: This,
  ...args: Args
): LuaMultiReturn<[true, R] | [false, E]>;
declare function xpcall<Args extends any[], R, E>(
  this: void,
  f: (this: void, ...args: Args) => R,
  msgh: (this: void, err: any) => E,
  ...args: Args
): LuaMultiReturn<[true, R] | [false, E]>;
