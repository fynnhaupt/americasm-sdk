/// <reference types="@typescript-to-lua/language-extensions" />

/*
 * Signatures and doc comments from lua-types 2.15.0 (https://github.com/TypeScriptToLua/lua-types):
 *
 * MIT License
 *
 * Copyright (c) ark120202
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 * and associated documentation files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or
 * substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 * BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 * DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

/* eslint-disable @typescript-eslint/no-explicit-any -- Lua values are free-form */

/*
 * The Lua 5.4 standard library as AmericasM's sandbox offers it to every script, on the client and
 * the server: `crates/americasm-script-lua/src/sandbox.rs` at v3.7.1, the tag that sdk.json names
 * (see docs/decisions/0011). The sandbox loads the base library, `coroutine`, `table`, `string`,
 * `utf8`, `math` and `os`, then removes `io`, `package`, `debug`, `dofile`, `loadfile`, `load`,
 * `require`, `collectgarbage` and `string.dump`, and keeps only `time`, `clock`, `date` and
 * `difftime` of `os`. `setmetatable` and `rawset` refuse `__gc` and `__close`.
 */

// Types

/** A coroutine, as `coroutine.create` returns it. */
interface LuaThread {
  readonly __internal__: unique symbol;
}

/** A userdata value. */
interface LuaUserdata {
  readonly __internal__: unique symbol;
}

/** The fields that `os.time` reads from a table. */
interface LuaDateInfo {
  year: number;
  month: number;
  day: number;
  hour?: number;
  min?: number;
  sec?: number;
  isdst?: boolean;
}

/** The table that `os.date('*t')` returns. */
interface LuaDateInfoResult {
  year: number;
  month: number;
  day: number;
  hour: number;
  min: number;
  sec: number;
  isdst: boolean;
  yday: number;
  wday: number;
}

/**
 * The fields of a metatable. The sandbox refuses `__gc` and `__close`, in `setmetatable`, in
 * `rawset` and when they are added to a metatable later, so they are not declared.
 */
interface LuaMetatable<
  T,
  TIndex extends object | ((this: T, key: any) => any) | undefined =
    object | ((this: T, key: any) => any) | undefined
> {
  /**
   * the addition (+) operation. If any operand for an addition is not a number (nor a string
   * coercible to a number), Lua will try to call a metamethod. First, Lua will check the first
   * operand (even if it is valid). If that operand does not define a metamethod for __add, then Lua
   * will check the second operand. If Lua can find a metamethod, it calls the metamethod with the
   * two operands as arguments, and the result of the call (adjusted to one value) is the result of
   * the operation. Otherwise, it raises an error.
   */
  __add?(this: T, operand: any): any;

  /** the subtraction (-) operation. Behavior similar to the addition operation. */
  __sub?(this: T, operand: any): any;

  /** the multiplication (*) operation. Behavior similar to the addition operation. */
  __mul?(this: T, operand: any): any;

  /** the division (/) operation. Behavior similar to the addition operation. */
  __div?(this: T, operand: any): any;

  /** the modulo (%) operation. Behavior similar to the addition operation. */
  __mod?(this: T, operand: any): any;

  /** the exponentiation (^) operation. Behavior similar to the addition operation. */
  __pow?(this: T, operand: any): any;

  /** the negation (unary -) operation. Behavior similar to the addition operation. */
  __unm?(this: T, operand: any): any;

  /** the floor division (//) operation. Behavior similar to the addition operation. */
  __idiv?(this: T, operand: any): any;

  /**
   * the bitwise AND (&) operation. Behavior similar to the addition operation, except that Lua will
   * try a metamethod if any operand is neither an integer nor a value coercible to an integer.
   */
  __band?(this: T, operand: any): any;

  /** the bitwise OR (|) operation. Behavior similar to the bitwise AND operation. */
  __bor?(this: T, operand: any): any;

  /**
   * the bitwise exclusive OR (binary ~) operation. Behavior similar to the bitwise AND operation.
   */
  __bxor?(this: T, operand: any): any;

  /** the bitwise NOT (unary ~) operation. Behavior similar to the bitwise AND operation. */
  __bnot?(this: T, operand: any): any;

  /** the bitwise left shift (<<) operation. Behavior similar to the bitwise AND operation. */
  __shl?(this: T, operand: any): any;

  /** the bitwise right shift (>>) operation. Behavior similar to the bitwise AND operation. */
  __shr?(this: T, operand: any): any;

  /**
   * the concatenation (..) operation. Behavior similar to the addition operation, except that Lua
   * will try a metamethod if any operand is neither a string nor a number (which is always
   * coercible to a string).
   */
  __concat?(this: T, operand: any): any;

  /**
   * the length (#) operation. If the object is not a string, Lua will try its metamethod. If there
   * is a metamethod, Lua calls it with the object as argument, and the result of the call (always
   * adjusted to one value) is the result of the operation. If there is no metamethod but the
   * object is a table, then Lua uses the table length operation. Otherwise, Lua raises an error.
   */
  __len?(this: T): any;

  /**
   * the equal (==) operation. Behavior similar to the addition operation, except that Lua will try
   * a metamethod only when the values being compared are either both tables or both full userdata
   * and they are not primitively equal. The result of the call is always converted to a boolean.
   */
  __eq?(this: T, operand: any): boolean;

  /**
   * the less than (<) operation. Behavior similar to the addition operation, except that Lua will
   * try a metamethod only when the values being compared are neither both numbers nor both
   * strings. The result of the call is always converted to a boolean.
   */
  __lt?(this: T, operand: any): boolean;

  /**
   * the less equal (<=) operation. Behavior similar to the less than operation. Lua 5.4 no longer
   * falls back to __lt when __le is missing.
   */
  __le?(this: T, operand: any): boolean;

  /**
   * The indexing access table[key]. This event happens when table is not a table or when key is
   * not present in table. The metamethod is looked up in table.
   *
   * Despite the name, the metamethod for this event can be either a function or a table. If it is
   * a function, it is called with table and key as arguments, and the result of the call (adjusted
   * to one value) is the result of the operation. If it is a table, the final result is the result
   * of indexing this table with key. (This indexing is regular, not raw, and therefore can trigger
   * another metamethod.)
   */
  __index?: TIndex;

  /**
   * The indexing assignment table[key] = value. Like the index event, this event happens when
   * table is not a table or when key is not present in table. The metamethod is looked up in
   * table.
   *
   * Like with indexing, the metamethod for this event can be either a function or a table. If it
   * is a function, it is called with table, key, and value as arguments. If it is a table, Lua does
   * an indexing assignment to this table with the same key and value. (This assignment is regular,
   * not raw, and therefore can trigger another metamethod.)
   *
   * Whenever there is a __newindex metamethod, Lua does not perform the primitive assignment. (If
   * necessary, the metamethod itself can call rawset to do the assignment.)
   */
  __newindex?: object | ((this: T, key: any, value: any) => void);

  /**
   * The call operation func(args). This event happens when Lua tries to call a non-function value
   * (that is, func is not a function). The metamethod is looked up in func. If present, the
   * metamethod is called with func as its first argument, followed by the arguments of the
   * original call (args). All results of the call are the result of the operation. (This is the
   * only metamethod that allows multiple results.)
   */
  __call?(this: T, ...args: any[]): any;

  /**
   * If the metatable of v has a __tostring field, then tostring calls the corresponding value with
   * v as argument, and uses the result of the call as its result.
   */
  __tostring?(this: T): string;

  /**
   * If this field is a string containing the character 'k', the keys in the table are weak. If it
   * contains 'v', the values in the table are weak.
   */
  __mode?: 'k' | 'v' | 'kv';

  /** If the object's metatable has this field, `getmetatable` returns the associated value. */
  __metatable?: any;

  /**
   * Handle iteration through table pairs when `for k,v in pairs(tbl) do ... end` is called.
   */
  __pairs?<T>(this: void, t: T): [(this: void, t: T, index?: any) => [any, any], T];
}

// Basic functions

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

// coroutine

/**
 * This library comprises the operations to manipulate coroutines, which come inside the table
 * coroutine.
 */
declare namespace coroutine {
  /**
   * Closes coroutine co, that is, puts it in a dead state. co must be suspended or dead. Returns
   * true, or false plus the error object when the coroutine had stopped with an error.
   */
  function close(this: void, co: LuaThread): LuaMultiReturn<[true] | [false, any]>;

  /**
   * Creates a new coroutine, with body f. f must be a function. Returns this new coroutine, an
   * object with type "thread".
   */
  function create(this: void, f: (this: void, ...args: any[]) => any): LuaThread;

  /**
   * Returns true when the running coroutine can yield.
   *
   * A running coroutine is yieldable if it is not the main thread and it is not inside a
   * non-yieldable C function.
   */
  function isyieldable(this: void): boolean;

  /**
   * Starts or continues the execution of coroutine co. The first time you resume a coroutine, it
   * starts running its body. The values val1, ... are passed as the arguments to the body
   * function. If the coroutine has yielded, resume restarts it; the values val1, ... are passed as
   * the results from the yield.
   *
   * If the coroutine runs without any errors, resume returns true plus any values passed to yield
   * (when the coroutine yields) or any values returned by the body function (when the coroutine
   * terminates). If there is any error, resume returns false plus the error message.
   */
  function resume(
    this: void,
    co: LuaThread,
    ...val: any[]
  ): LuaMultiReturn<[true, ...any[]] | [false, string]>;

  /**
   * Returns the running coroutine plus a boolean, true when the running coroutine is the main one.
   */
  function running(this: void): LuaMultiReturn<[LuaThread, boolean]>;

  /**
   * Returns the status of coroutine co, as a string: "running", if the coroutine is running (that
   * is, it called status); "suspended", if the coroutine is suspended in a call to yield, or if it
   * has not started running yet; "normal" if the coroutine is active but not running (that is, it
   * has resumed another coroutine); and "dead" if the coroutine has finished its body function, or
   * if it has stopped with an error.
   */
  function status(this: void, co: LuaThread): 'running' | 'suspended' | 'normal' | 'dead';

  /**
   * Creates a new coroutine, with body f. f must be a function. Returns a function that resumes
   * the coroutine each time it is called. Any arguments passed to the function behave as the extra
   * arguments to resume. Returns the same values returned by resume, except the first boolean. In
   * case of error, propagates the error.
   */
  function wrap(
    this: void,
    f: (this: void, ...args: any[]) => any
  ): (this: void, ...args: any[]) => LuaMultiReturn<any[]>;

  /**
   * Suspends the execution of the calling coroutine. Any arguments to yield are passed as extra
   * results to resume.
   */
  function yield(this: void, ...args: any[]): LuaMultiReturn<any[]>;
}

// math

/**
 * This library provides basic mathematical functions. It provides all its functions and constants
 * inside the table math. Functions with the annotation "integer/float" give integer results for
 * integer arguments and float results for float (or mixed) arguments. Rounding functions
 * (math.ceil, math.floor, and math.modf) return an integer when the result fits in the range of an
 * integer, or a float otherwise.
 */
declare namespace math {
  /** Returns the absolute value of x. (integer/float) */
  function abs(this: void, x: number): number;

  /** Returns the arc cosine of x (in radians). */
  function acos(this: void, x: number): number;

  /** Returns the arc sine of x (in radians). */
  function asin(this: void, x: number): number;

  /**
   * Returns the arc tangent of y/x (in radians), but uses the signs of both parameters to find the
   * quadrant of the result. (It also handles correctly the case of x being zero.)
   *
   * The default value for x is 1, so that the call math.atan(y) returns the arc tangent of y.
   */
  function atan(this: void, y: number, x?: number): number;

  /** Returns the smallest integral value larger than or equal to x. */
  function ceil(this: void, x: number): number;

  /** Returns the cosine of x (assumed to be in radians). */
  function cos(this: void, x: number): number;

  /** Converts the angle x from radians to degrees. */
  function deg(this: void, x: number): number;

  /** Returns the value ex (where e is the base of natural logarithms). */
  function exp(this: void, x: number): number;

  /** Returns the largest integral value smaller than or equal to x. */
  function floor(this: void, x: number): number;

  /**
   * Returns the remainder of the division of x by y that rounds the quotient towards zero.
   * (integer/float)
   */
  function fmod(this: void, x: number, y: number): number;

  /** The float value HUGE_VAL, a value larger than any other numeric value. */
  const huge: number;

  /**
   * Returns the logarithm of x in the given base. The default for base is e (so that the function
   * returns the natural logarithm of x).
   */
  function log(this: void, x: number, base?: number): number;

  /**
   * Returns the argument with the maximum value, according to the Lua operator <. (integer/float)
   */
  function max(this: void, x: number, ...numbers: number[]): number;

  /** An integer with the maximum value for an integer. */
  const maxinteger: number;

  /**
   * Returns the argument with the minimum value, according to the Lua operator <. (integer/float)
   */
  function min(this: void, x: number, ...numbers: number[]): number;

  /** An integer with the minimum value for an integer. */
  const mininteger: number;

  /**
   * Returns the integral part of x and the fractional part of x. Its second result is always a
   * float.
   */
  function modf(this: void, x: number): LuaMultiReturn<[number, number]>;

  /** The value of π. */
  const pi: number;

  /** Converts the angle x from degrees to radians. */
  function rad(this: void, x: number): number;

  /**
   * When called without arguments, returns a pseudo-random float with uniform distribution in the
   * range [0,1). When called with two integers m and n, math.random returns a pseudo-random integer
   * with uniform distribution in the range [m, n]. The call math.random(n), for a positive n, is
   * equivalent to math.random(1,n). The call math.random(0) produces an integer with all bits
   * (pseudo)random.
   *
   * The results from this function have good statistical qualities, but they are not
   * cryptographically secure.
   */
  function random(this: void, m?: number, n?: number): number;

  /**
   * Sets x and y as the "seed" for the pseudo-random generator: equal seeds produce equal
   * sequences of numbers. The default for y is zero.
   */
  function randomseed(this: void, x: number, y?: number): number;

  /** Returns the sine of x (assumed to be in radians). */
  function sin(this: void, x: number): number;

  /**
   * Returns the square root of x. (You can also use the expression x^0.5 to compute this value.)
   */
  function sqrt(this: void, x: number): number;

  /** Returns the tangent of x (assumed to be in radians). */
  function tan(this: void, x: number): number;

  /**
   * If the value x is convertible to an integer, returns that integer. Otherwise, returns nil.
   */
  function tointeger(this: void, x: number): number;

  /**
   * Returns "integer" if x is an integer, "float" if it is a float, or nil if x is not a number.
   */
  function type(this: void, x: number): 'integer' | 'float' | undefined;

  /**
   * Returns a boolean, true if and only if integer m is below integer n when they are compared as
   * unsigned integers.
   */
  function ult(this: void, m: number, n: number): boolean;
}

// os

/**
 * Operating System Facilities. The sandbox keeps only `os.time`, `os.clock`, `os.date` and
 * `os.difftime`, which read the clock.
 */
declare namespace os {
  /** Returns the seconds since the resource's Lua VM started, as a float. */
  function clock(this: void): number;

  /**
   * Returns a string or a table containing date and time, formatted according to the given string
   * format. The sandbox raises an error for a format longer than 256 characters.
   *
   * If the time argument is present, this is the time to be formatted (see the os.time function
   * for a description of this value). Otherwise, date formats the current time.
   *
   * If format starts with '!', then the date is formatted in Coordinated Universal Time. After this
   * optional character, if format is the string "*t", then date returns a table with the following
   * fields: year, month (1–12), day (1–31), hour (0–23), min (0–59), sec (0–61), wday (weekday,
   * 1–7, Sunday is 1), yday (day of the year, 1–366), and isdst (daylight saving flag, a boolean).
   * This last field may be absent if the information is not available.
   *
   * If format is not "*t", then date returns the date as a string, formatted according to the same
   * rules as the ISO C function strftime.
   *
   * When called without arguments, date returns a reasonable date and time representation that
   * depends on the host system and on the current locale. (More specifically, os.date() is
   * equivalent to os.date("%c").)
   */
  function date(this: void, format?: string, time?: number): string;
  function date(this: void, format: '*t', time?: number): LuaDateInfoResult;

  /**
   * Returns the difference, in seconds, from time t1 to time t2 (where the times are values
   * returned by os.time). In POSIX, Windows, and some other systems, this value is exactly t2-t1.
   */
  function difftime(this: void, t1: number, t2: number): number;

  /**
   * Returns the current time when called without arguments, or a time representing the local date
   * and time specified by the given table. This table must have fields year, month, and day, and
   * may have fields hour (default is 12), min (default is 0), sec (default is 0), and isdst
   * (default is nil). Other fields are ignored. For a description of these fields, see the os.date
   * function.
   *
   * The values in these fields do not need to be inside their valid ranges. For instance, if sec
   * is -10, it means -10 seconds from the time specified by the other fields; if hour is 1000, it
   * means +1000 hours from the time specified by the other fields.
   *
   * The returned value is a number, whose meaning depends on your system. In POSIX, Windows, and
   * some other systems, this number counts the number of seconds since some given start time (the
   * "epoch"). In other systems, the meaning is not specified, and the number returned by time can
   * be used only as an argument to os.date and os.difftime.
   */
  function time(this: void): number;
  function time(this: void, table: LuaDateInfo): number;
}

// string

/**
 * This library provides generic functions for string manipulation, such as finding and extracting
 * substrings, and pattern matching. When indexing a string in Lua, the first character is at
 * position 1 (not at 0, as in C). Indices are allowed to be negative and are interpreted as
 * indexing backwards, from the end of the string. Thus, the last character is at position -1, and
 * so on.
 *
 * The string library provides all its functions inside the table string. It also sets a metatable
 * for strings where the __index field points to the string table. Therefore, you can use the
 * string functions in object-oriented style. For instance, string.byte(s,i) can be written as
 * s:byte(i).
 *
 * The string library assumes one-byte character encodings.
 *
 * The sandbox limits the pattern functions `find`, `match`, `gmatch` and `gsub`, and raises an
 * error past a limit: the subject string has at most 64 KiB, and a pattern at most 1024 bytes, 4
 * captures, 3 of the quantifiers `*`, `+` and `-`, 4 quantifiers with `?`, and one of `.*`, `.+`
 * and `.-`. A pattern that could backtrack too long on its subject is refused too. A plain
 * `find` only limits the subject and the needle to 64 KiB each.
 */
declare namespace string {
  /**
   * Returns the internal numeric codes of the characters s[i], s[i+1], ..., s[j]. The default value
   * for i is 1; the default value for j is i. These indices are corrected following the same rules
   * of function string.sub.
   *
   * Numeric codes are not necessarily portable across platforms.
   */
  function byte(this: void, s: string, i?: number): number;
  function byte(this: void, s: string, i?: number, j?: number): LuaMultiReturn<number[]>;

  /**
   * Receives zero or more integers. Returns a string with length equal to the number of arguments,
   * in which each character has the internal numeric code equal to its corresponding argument.
   *
   * Numeric codes are not necessarily portable across platforms.
   */
  function char(this: void, ...args: number[]): string;

  /**
   * Looks for the first match of pattern in the string s. If it finds a match, then find returns
   * the indices of s where this occurrence starts and ends; otherwise, it returns nil. A third,
   * optional numeric argument init specifies where to start the search; its default value is 1 and
   * can be negative. A value of true as a fourth, optional argument plain turns off the pattern
   * matching facilities, so the function does a plain "find substring" operation, with no
   * characters in pattern being considered magic. Note that if plain is given, then init must be
   * given as well.
   *
   * If the pattern has captures, then in a successful match the captured values are also
   * returned, after the two indices. The sandbox limits the subject and the pattern (see
   * `string`).
   */
  function find(
    this: void,
    s: string,
    pattern: string,
    init?: number,
    plain?: boolean
  ): LuaMultiReturn<[number, number, ...string[]] | []>;

  /**
   * Returns a formatted version of its variable number of arguments following the description
   * given in its first argument (which must be a string). The format string follows the same rules
   * as the ISO C function sprintf. The only differences are that the options/modifiers *, h, L, l,
   * n, and p are not supported and that there is an extra option, q.
   *
   * The q option formats a string between double quotes, using escape sequences when necessary to
   * ensure that it can safely be read back by the Lua interpreter.
   *
   * Options A, a, E, e, f, G, and g all expect a number as argument. Options c, d, i, o, u, X, and
   * x expect an integer.
   *
   * Option s expects a string; if its argument is not a string, it is converted to one following
   * the same rules of tostring. If the option has any modifier (flags, width, length), the string
   * argument should not contain embedded zeros.
   */
  function format(this: void, formatstring: string, ...args: any[]): string;

  /**
   * Returns an iterator function that, each time it is called, returns the next captures from
   * pattern over the string s. If pattern specifies no captures, then the whole match is produced
   * in each call.
   *
   * As an example, the following loop will iterate over all the words from string s, printing one
   * per line:
   *
   * ```
   * s = "hello world from Lua"
   * for w in string.gmatch(s, "%a+") do
   *   print(w)
   * end
   * ```
   *
   * For this function, a caret '^' at the start of a pattern does not work as an anchor, as this
   * would prevent the iteration. The sandbox limits the subject and the pattern (see `string`).
   */
  function gmatch(this: void, s: string, pattern: string): LuaIterable<LuaMultiReturn<string[]>>;

  /**
   * Returns a copy of s in which all (or the first n, if given) occurrences of the pattern have
   * been replaced by a replacement string specified by repl, which can be a string, a table, or a
   * function. gsub also returns, as its second value, the total number of matches that occurred.
   * The name gsub comes from Global SUBstitution.
   *
   * If repl is a string, then its value is used for replacement. The character % works as an
   * escape character: any sequence in repl of the form %d, with d between 1 and 9, stands for the
   * value of the d-th captured substring. The sequence %0 stands for the whole match. The sequence
   * %% stands for a single %.
   *
   * If repl is a table, then the table is queried for every match, using the first capture as the
   * key.
   *
   * If repl is a function, then this function is called every time a match occurs, with all
   * captured substrings passed as arguments, in order.
   *
   * In any case, if the pattern specifies no captures, then it behaves as if the whole pattern was
   * inside a capture.
   *
   * If the value returned by the table query or by the function call is a string or a number, then
   * it is used as the replacement string; otherwise, if it is false or nil, then there is no
   * replacement (that is, the original match is kept in the string).
   *
   * The sandbox limits the subject and the pattern (see `string`) and a replacement string to 4096
   * bytes. It raises an error when the result could pass 1 MiB: for a replacement string, as soon
   * as (#s + 1) * #repl is over 1 MiB, even if fewer matches would fit; for a table or a
   * function, once the replacements so far pass it.
   */
  function gsub(
    this: void,
    s: string,
    pattern: string,
    repl: string | Record<string, string> | ((this: void, ...matches: string[]) => string),
    n?: number
  ): LuaMultiReturn<[string, number]>;

  /**
   * Receives a string and returns its length. The empty string "" has length 0. Embedded zeros are
   * counted, so "a\000bc\000" has length 5.
   */
  function len(this: void, s: string): number;

  /**
   * Receives a string and returns a copy of this string with all uppercase letters changed to
   * lowercase. All other characters are left unchanged. The definition of what an uppercase letter
   * is depends on the current locale.
   */
  function lower(this: void, s: string): string;

  /**
   * Looks for the first match of pattern in the string s. If it finds one, then match returns the
   * captures from the pattern; otherwise it returns nil. If pattern specifies no captures, then the
   * whole match is returned. A third, optional numeric argument init specifies where to start the
   * search; its default value is 1 and can be negative. The sandbox limits the subject and the
   * pattern (see `string`).
   */
  function match(this: void, s: string, pattern: string, init?: number): LuaMultiReturn<string[]>;

  /**
   * Returns a binary string containing the values v1, v2, etc. packed (that is, serialized in
   * binary form) according to the format string fmt.
   */
  function pack(this: void, fmt: string, ...values: any[]): string;

  /**
   * Returns the size of a string resulting from string.pack with the given format. The format
   * string cannot have the variable-length options 's' or 'z'.
   */
  function packsize(this: void, fmt: string): number;

  /**
   * Returns a string that is the concatenation of n copies of the string s separated by the string
   * sep. The default value for sep is the empty string (that is, no separator). Returns the empty
   * string if n is not positive. The sandbox raises an error for a result over 1 MiB.
   */
  function rep(this: void, s: string, n: number, sep?: string): string;

  /** Returns a string that is the string s reversed. */
  function reverse(this: void, s: string): string;

  /**
   * Returns the substring of s that starts at i and continues until j; i and j can be negative. If
   * j is absent, then it is assumed to be equal to -1 (which is the same as the string length). In
   * particular, the call string.sub(s,1,j) returns a prefix of s with length j, and string.sub(s,
   * -i) (for a positive i) returns a suffix of s with length i.
   *
   * If, after the translation of negative indices, i is less than 1, it is corrected to 1. If j is
   * greater than the string length, it is corrected to that length. If, after these corrections, i
   * is greater than j, the function returns the empty string.
   */
  function sub(this: void, s: string, i: number, j?: number): string;

  /**
   * Returns the values packed in string s (see string.pack) according to the format string fmt. An
   * optional pos marks where to start reading in s (default is 1). After the read values, this
   * function also returns the index of the first unread byte in s.
   */
  function unpack(this: void, fmt: string, s: string, pos?: number): LuaMultiReturn<any[]>;

  /**
   * Receives a string and returns a copy of this string with all lowercase letters changed to
   * uppercase. All other characters are left unchanged. The definition of what a lowercase letter
   * is depends on the current locale.
   */
  function upper(this: void, s: string): string;
}

// table

/**
 * This library provides generic functions for table manipulation. It provides all its functions
 * inside the table table.
 *
 * Remember that, whenever an operation needs the length of a table, all caveats about the length
 * operator apply. All functions ignore non-numeric keys in the tables given as arguments.
 */
declare namespace table {
  /**
   * Given a list where all elements are strings or numbers, returns the string
   * list[i]..sep..list[i+1] ··· sep..list[j]. The default value for sep is the empty string, the
   * default for i is 1, and the default for j is #list. If i is greater than j, returns the empty
   * string.
   */
  function concat(
    this: void,
    list: (string | number)[],
    sep?: string,
    i?: number,
    j?: number
  ): string;

  /**
   * Inserts element value at position pos in list, shifting up the elements list[pos],
   * list[pos+1], ···, list[#list]. The default value for pos is #list+1, so that a call
   * table.insert(t,x) inserts x at the end of list t.
   */
  function insert<T>(this: void, list: T[], value: T): void;
  function insert<T>(this: void, list: T[], pos: number, value: T): void;

  /**
   * Moves elements from table a1 to table a2, performing the equivalent to the following multiple
   * assignment: a2[t],··· = a1[f],···,a1[e]. The default for a2 is a1. The destination range can
   * overlap with the source range. The number of elements to be moved must fit in a Lua integer.
   *
   * Returns the destination table a2.
   */
  function move<T1, T2 = T1>(
    this: void,
    a1: T1[],
    f: number,
    e: number,
    t: number,
    a2?: T2[]
  ): (T2 | T1)[];

  /**
   * Returns a new table with all parameters stored into keys 1, 2, etc. and with a field "n" with
   * the total number of parameters. Note that the resulting table may not be a sequence.
   */
  function pack<T extends any[]>(this: void, ...args: T): T & { n: number };

  /**
   * Removes from list the element at position pos, returning the value of the removed element.
   * When pos is an integer between 1 and #list, it shifts down the elements list[pos+1],
   * list[pos+2], ···, list[#list] and erases element list[#list]; The index pos can also be 0 when
   * #list is 0, or #list + 1; in those cases, the function erases the element list[pos].
   *
   * The default value for pos is #list, so that a call table.remove(l) removes the last element of
   * list l.
   */
  function remove<T>(this: void, list: T[], pos?: number): T | undefined;

  /**
   * Sorts list elements in a given order, in-place, from list[1] to list[#list]. If comp is given,
   * then it must be a function that receives two list elements and returns true when the first
   * element must come before the second in the final order (so that, after the sort, i < j implies
   * not comp(list[j],list[i])). If comp is not given, then the standard Lua operator < is used
   * instead.
   *
   * Note that the comp function must define a strict partial order over the elements in the list;
   * that is, it must be asymmetric and transitive. Otherwise, no valid sort may be possible.
   *
   * The sort algorithm is not stable: elements considered equal by the given order may have their
   * relative positions changed by the sort.
   */
  function sort<T>(this: void, list: T[], comp?: (this: void, a: T, b: T) => boolean): void;

  /**
   * Returns the elements from the given list. This function is equivalent to
   *
   * `return list[i], list[i+1], ···, list[j]`
   *
   * By default, i is 1 and j is #list.
   */
  function unpack<T extends any[]>(this: void, list: T): LuaMultiReturn<T>;
  function unpack<T>(this: void, list: T[], i: number, j?: number): LuaMultiReturn<T[]>;
}

// utf8

/**
 * This library provides basic support for UTF-8 encoding. It provides all its functions inside
 * the table utf8. This library does not provide any support for Unicode other than the handling of
 * the encoding. Any operation that needs the meaning of a character, such as character
 * classification, is outside its scope.
 *
 * Unless stated otherwise, all functions that expect a byte position as a parameter assume that
 * the given position is either the start of a byte sequence or one plus the length of the subject
 * string. As in the string library, negative indices count from the end of the string.
 *
 * The functions that take `lax` accept invalid code points, such as surrogates, when it is true.
 */
declare namespace utf8 {
  /**
   * Receives zero or more integers, converts each one to its corresponding UTF-8 byte sequence and
   * returns a string with the concatenation of all these sequences
   */
  function char(this: void, ...args: number[]): string;

  /**
   * The pattern (a string, not a function) "[\0-\x7F\xC2-\xFD][\x80-\xBF]*", which matches exactly
   * one UTF-8 byte sequence, assuming that the subject is a valid UTF-8 string.
   */
  const charpattern: string;

  /**
   * Returns the codepoints (as integers) from all characters in s that start between byte position
   * i and j (both included). The default for i is 1 and for j is i. It raises an error if it meets
   * any invalid byte sequence.
   */
  function codepoint(
    this: void,
    s: string,
    i?: number,
    j?: number,
    lax?: boolean
  ): LuaMultiReturn<number[]>;

  /**
   * Returns values so that the construction
   *
   * `for p, c in utf8.codes(s) do body end`
   *
   * will iterate over all characters in string s, with p being the position (in bytes) and c the
   * code point of each character. It raises an error if it meets any invalid byte sequence.
   */
  function codes<S extends string>(
    this: void,
    s: S,
    lax?: boolean
  ): [(this: void, s: S, index?: number) => LuaMultiReturn<[number, number]>, S, 0];

  /**
   * Returns the number of UTF-8 characters in string s that start between positions i and j (both
   * inclusive). The default for i is 1 and for j is -1. If it finds any invalid byte sequence,
   * returns a false value plus the position of the first invalid byte.
   */
  function len(this: void, s: string, i?: number, j?: number, lax?: boolean): number;

  /**
   * Returns the position (in bytes) where the encoding of the n-th character of s (counting from
   * position i) starts. A negative n gets characters before position i. The default for i is 1
   * when n is non-negative and #s + 1 otherwise, so that utf8.offset(s, -n) gets the offset of the
   * n-th character from the end of the string. If the specified character is neither in the
   * subject nor right after its end, the function returns nil.
   *
   * As a special case, when n is 0 the function returns the start of the encoding of the character
   * that contains the i-th byte of s.
   *
   * This function assumes that s is a valid UTF-8 string.
   */
  function offset(this: void, s: string, n?: number, i?: number): number;
}
