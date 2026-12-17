/// <reference types="@typescript-to-lua/language-extensions" />
/// <reference lib="es2015.iterable" />
/// <reference types="lua-types/core/coroutine" />
/// <reference types="lua-types/core/math" />
/// <reference types="lua-types/core/metatable" />
/// <reference types="lua-types/core/table" />
/// <reference types="lua-types/special/5.4-only" />

/** @noSelfInFile */

/*
 * The Lua 5.4 standard library without what AmericasM's sandbox removes.
 *
 * The declarations below are copied from the lua-types 2.15.0 files that also declare removed
 * functions, and from the one for utf8.offset, which lacks @noSelfInFile and so compiles to a
 * wrong call. lua-types: Copyright (c) ark120202, MIT License.
 */

/* eslint-disable -- copied from lua-types */

// From lua-types/core/global.d.ts

interface LuaThread {
  readonly __internal__: unique symbol;
}

interface LuaUserdata {
  readonly __internal__: unique symbol;
}

/**
 * A global variable (not a function) that holds a string containing the running
 * Lua version.
 */
declare const _VERSION:
  | ('Lua 5.0' | 'Lua 5.0.1' | 'Lua 5.0.2' | 'Lua 5.0.3')
  | 'Lua 5.1'
  | 'Lua 5.2'
  | 'Lua 5.3'
  | 'Lua 5.4';

/**
 * A global variable (not a function) that holds the global environment (see
 * §2.2). Lua itself does not use this variable; changing its value does not
 * affect any environment, nor vice versa.
 */
declare const _G: typeof globalThis;

/**
 * Calls error if the value of its argument `v` is false (i.e., nil or false);
 * otherwise, returns all its arguments. In case of error, `message` is the
 * error object; when absent, it defaults to "assertion failed!"
 */
declare function assert<V>(v: V): Exclude<V, undefined | null | false>;

declare function assert<V, A extends any[]>(
  v: V,
  ...args: A
): LuaMultiReturn<[Exclude<V, undefined | null | false>, ...A]>;

/**
 * Terminates the last protected function called and returns message as the
 * error object. Function error never returns.
 *
 * Usually, error adds some information about the error position at the
 * beginning of the message, if the message is a string. The level argument
 * specifies how to get the error position. With level 1 (the default), the
 * error position is where the error function was called. Level 2 points the
 * error to where the function that called error was called; and so on. Passing
 * a level 0 avoids the addition of error position information to the message.
 */
declare function error(message: string, level?: number): never;

/**
 * If object does not have a metatable, returns nil. Otherwise, if the object's
 * metatable has a __metatable field, returns the associated value. Otherwise,
 * returns the metatable of the given object.
 */
declare function getmetatable<T>(object: T): LuaMetatable<T> | undefined;

/**
 * Returns three values (an iterator function, the table t, and 0) so that the
 * construction
 *
 * `for i,v in ipairs(t) do body end`
 *
 * will iterate over the key–value pairs (1,t[1]), (2,t[2]), ..., up to the
 * first nil value.
 */
declare function ipairs<T>(
  t: Record<number, T>
): LuaIterable<LuaMultiReturn<[number, NonNullable<T>]>>;

/**
 * Allows a program to traverse all fields of a table. Its first argument is a
 * table and its second argument is an index in this table. next returns the
 * next index of the table and its associated value. When called with nil as its
 * second argument, next returns an initial index and its associated value. When
 * called with the last index, or with nil in an empty table, next returns nil.
 * If the second argument is absent, then it is interpreted as nil. In
 * particular, you can use next(t) to check whether a table is empty.
 *
 * The order in which the indices are enumerated is not specified, even for
 * numeric indices. (To traverse a table in numerical order, use a numerical
 * for.)
 *
 * The behavior of next is undefined if, during the traversal, you assign any
 * value to a non-existent field in the table. You may however modify existing
 * fields. In particular, you may clear existing fields.
 */
declare function next(table: object, index?: any): LuaMultiReturn<[any, any] | []>;

/**
 * If t has a metamethod __pairs, calls it with t as argument and returns the
 * first three results from the call. Otherwise, returns three values: the next
 * function, the table t, and nil, so that the construction
 *
 * `for k,v in pairs(t) do body end`
 *
 * will iterate over all key–value pairs of table t.
 *
 * See function next for the caveats of modifying the table during its
 * traversal.
 */
declare function pairs<TKey extends AnyNotNil, TValue>(
  t: LuaTable<TKey, TValue>
): LuaIterable<LuaMultiReturn<[TKey, NonNullable<TValue>]>>;

declare function pairs<T>(t: T): LuaIterable<LuaMultiReturn<[keyof T, NonNullable<T[keyof T]>]>>;

/**
 * Calls function f with the given arguments in protected mode. This means that
 * any error inside f is not propagated; instead, pcall catches the error and
 * returns a status code. Its first result is the status code (a boolean), which
 * is true if the call succeeds without errors. In such case, pcall also returns
 * all results from the call, after this first result. In case of any error,
 * pcall returns false plus the error message.
 */
declare function pcall<This, Args extends any[], R>(
  f: (this: This, ...args: Args) => R,
  context: This,
  ...args: Args
): LuaMultiReturn<[true, R] | [false, string]>;

declare function pcall<A extends any[], R>(
  f: (this: void, ...args: A) => R,
  ...args: A
): LuaMultiReturn<[true, R] | [false, string]>;

/**
 * Receives any number of arguments and prints their values to stdout, using the
 * tostring function to convert each argument to a string. print is not intended
 * for formatted output, but only as a quick way to show a value, for instance
 * for debugging. For complete control over the output, use string.format and
 * io.write.
 */
declare function print(...args: any[]): void;

/**
 * Checks whether v1 is equal to v2, without invoking the __eq metamethod.
 * Returns a boolean.
 */
declare function rawequal<T>(v1: T, v2: T): boolean;

/**
 * Gets the real value of table[index], without invoking the __index metamethod.
 * table must be a table; index may be any value.
 */
declare function rawget<T extends object, K extends keyof T>(table: T, index: K): T[K];

/**
 * Returns the length of the object v, which must be a table or a string,
 * without invoking the __len metamethod. Returns an integer.
 */
declare function rawlen(v: object | string): number;

/**
 * Sets the real value of table[index] to value, without invoking the __newindex
 * metamethod. table must be a table, index any value different from nil and
 * NaN, and value any Lua value.
 *
 * This function returns table.
 */
declare function rawset<T extends object, K extends keyof T>(table: T, index: K, value: T[K]): T;

/**
 * If index is a number, returns all arguments after argument number index; a
 * negative number indexes from the end (-1 is the last argument). Otherwise,
 * index must be the string "#", and select returns the total number of extra
 * arguments it received.
 */
declare function select<T>(index: number, ...args: T[]): LuaMultiReturn<T[]>;

/**
 * If index is a number, returns all arguments after argument number index; a
 * negative number indexes from the end (-1 is the last argument). Otherwise,
 * index must be the string "#", and select returns the total number of extra
 * arguments it received.
 */
declare function select<T>(index: '#', ...args: T[]): number;

/**
 * Sets the metatable for the given table. (To change the metatable of other
 * types from Lua code, you must use the debug library (§6.10).) If metatable is
 * nil, removes the metatable of the given table. If the original metatable has
 * a __metatable field, raises an error.
 *
 * This function returns table.
 */
declare function setmetatable<
  T extends object,
  TIndex extends object | ((this: T, key: any) => any) | undefined = undefined
>(
  table: T,
  metatable?: LuaMetatable<T, TIndex> | null
): TIndex extends (this: T, key: infer TKey) => infer TValue
  ? T & { [K in TKey & string]: TValue }
  : TIndex extends object
    ? T & TIndex
    : T;

/**
 * When called with no base, tonumber tries to convert its argument to a number.
 * If the argument is already a number or a string convertible to a number, then
 * tonumber returns this number; otherwise, it returns nil.
 *
 * The conversion of strings can result in integers or floats, according to the
 * lexical conventions of Lua (see §3.1). (The string may have leading and
 * trailing spaces and a sign.)
 *
 * When called with base, then e must be a string to be interpreted as an
 * integer numeral in that base. The base may be any integer between 2 and 36,
 * inclusive. In bases above 10, the letter 'A' (in either upper or lower case)
 * represents 10, 'B' represents 11, and so forth, with 'Z' representing 35. If
 * the string e is not a valid numeral in the given base, the function returns
 * nil.
 */
declare function tonumber(e: any, base?: number): number | undefined;

/**
 * Receives a value of any type and converts it to a string in a human-readable
 * format. (For complete control of how numbers are converted, use
 * string.format.)
 *
 * If the metatable of v has a __tostring field, then tostring calls the
 * corresponding value with v as argument, and uses the result of the call as
 * its result.
 */
declare function tostring(v: any): string;

/**
 * Returns the type of its only argument, coded as a string.
 */
declare function type(
  v: any
): 'nil' | 'number' | 'string' | 'boolean' | 'table' | 'function' | 'thread' | 'userdata';

// From lua-types/core/os.d.ts

interface LuaDateInfo {
  year: number;
  month: number;
  day: number;
  hour?: number;
  min?: number;
  sec?: number;
  isdst?: boolean;
}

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
 * Operating System Facilities
 */
declare namespace os {
  /**
   * Returns an approximation of the amount in seconds of CPU time used by the
   * program.
   */
  function clock(): number;

  /**
   * Returns a string or a table containing date and time, formatted according
   * to the given string format.
   *
   * If the time argument is present, this is the time to be formatted (see the
   * os.time function for a description of this value). Otherwise, date formats
   * the current time.
   *
   * If format starts with '!', then the date is formatted in Coordinated
   * Universal Time. After this optional character, if format is the string
   * "*t", then date returns a table with the following fields: year, month
   * (1–12), day (1–31), hour (0–23), min (0–59), sec (0–61), wday (weekday,
   * 1–7, Sunday is 1), yday (day of the year, 1–366), and isdst (daylight
   * saving flag, a boolean). This last field may be absent if the information
   * is not available.
   *
   * If format is not "*t", then date returns the date as a string, formatted
   * according to the same rules as the ISO C function strftime.
   *
   * When called without arguments, date returns a reasonable date and time
   * representation that depends on the host system and on the current locale.
   * (More specifically, os.date() is equivalent to os.date("%c").)
   *
   * On non-POSIX systems, this function may be not thread safe because of its
   * reliance on C function gmtime and C function localtime.
   */
  function date(format?: string, time?: number): string;

  /**
   * Returns a string or a table containing date and time, formatted according
   * to the given string format.
   *
   * If the time argument is present, this is the time to be formatted (see the
   * os.time function for a description of this value). Otherwise, date formats
   * the current time.
   *
   * If format starts with '!', then the date is formatted in Coordinated
   * Universal Time. After this optional character, if format is the string
   * "*t", then date returns a table with the following fields: year, month
   * (1–12), day (1–31), hour (0–23), min (0–59), sec (0–61), wday (weekday,
   * 1–7, Sunday is 1), yday (day of the year, 1–366), and isdst (daylight
   * saving flag, a boolean). This last field may be absent if the information
   * is not available.
   *
   * If format is not "*t", then date returns the date as a string, formatted
   * according to the same rules as the ISO C function strftime.
   *
   * When called without arguments, date returns a reasonable date and time
   * representation that depends on the host system and on the current locale.
   * (More specifically, os.date() is equivalent to os.date("%c").)
   *
   * On non-POSIX systems, this function may be not thread safe because of its
   * reliance on C function gmtime and C function localtime.
   */
  function date(format: '*t', time?: number): LuaDateInfoResult;

  /**
   * Returns the difference, in seconds, from time t1 to time t2 (where the
   * times are values returned by os.time). In POSIX, Windows, and some other
   * systems, this value is exactly t2-t1.
   */
  function difftime(t1: number, t2: number): number;

  /**
   * Returns the current time when called without arguments, or a time
   * representing the local date and time specified by the given table. This
   * table must have fields year, month, and day, and may have fields hour
   * (default is 12), min (default is 0), sec (default is 0), and isdst (default
   * is nil). Other fields are ignored. For a description of these fields, see
   * the os.date function.
   *
   * The values in these fields do not need to be inside their valid ranges. For
   * instance, if sec is -10, it means -10 seconds from the time specified by
   * the other fields; if hour is 1000, it means +1000 hours from the time
   * specified by the other fields.
   *
   * The returned value is a number, whose meaning depends on your system. In
   * POSIX, Windows, and some other systems, this number counts the number of
   * seconds since some given start time (the "epoch"). In other systems, the
   * meaning is not specified, and the number returned by time can be used only
   * as an argument to os.date and os.difftime.
   */
  function time(): number;

  /**
   * Returns the current time when called without arguments, or a time
   * representing the local date and time specified by the given table. This
   * table must have fields year, month, and day, and may have fields hour
   * (default is 12), min (default is 0), sec (default is 0), and isdst (default
   * is nil). Other fields are ignored. For a description of these fields, see
   * the os.date function.
   *
   * The values in these fields do not need to be inside their valid ranges. For
   * instance, if sec is -10, it means -10 seconds from the time specified by
   * the other fields; if hour is 1000, it means +1000 hours from the time
   * specified by the other fields.
   *
   * The returned value is a number, whose meaning depends on your system. In
   * POSIX, Windows, and some other systems, this number counts the number of
   * seconds since some given start time (the "epoch"). In other systems, the
   * meaning is not specified, and the number returned by time can be used only
   * as an argument to os.date and os.difftime.
   */
  function time(table: LuaDateInfo): number;
}

// From lua-types/core/string.d.ts

/**
 * This library provides generic functions for string manipulation, such as
 * finding and extracting substrings, and pattern matching. When indexing a
 * string in Lua, the first character is at position 1 (not at 0, as in C).
 * Indices are allowed to be negative and are interpreted as indexing backwards,
 * from the end of the string. Thus, the last character is at position -1, and
 * so on.
 *
 * The string library provides all its functions inside the table string. It
 * also sets a metatable for strings where the __index field points to the
 * string table. Therefore, you can use the string functions in object-oriented
 * style. For instance, string.byte(s,i) can be written as s:byte(i).
 *
 * The string library assumes one-byte character encodings.
 */
declare namespace string {
  /**
   * Returns the internal numeric codes of the characters s[i], s[i+1], ...,
   * s[j]. The default value for i is 1; the default value for j is i. These
   * indices are corrected following the same rules of function string.sub.
   *
   * Numeric codes are not necessarily portable across platforms.
   */
  function byte(s: string, i?: number): number;

  function byte(s: string, i?: number, j?: number): LuaMultiReturn<number[]>;

  /**
   * Receives zero or more integers. Returns a string with length equal to the
   * number of arguments, in which each character has the internal numeric code
   * equal to its corresponding argument.
   *
   * Numeric codes are not necessarily portable across platforms.
   */
  function char(...args: number[]): string;

  /**
   * Looks for the first match of pattern (see §6.4.1) in the string s. If it
   * finds a match, then find returns the indices of s where this occurrence
   * starts and ends; otherwise, it returns nil. A third, optional numeric
   * argument init specifies where to start the search; its default value is 1
   * and can be negative. A value of true as a fourth, optional argument plain
   * turns off the pattern matching facilities, so the function does a plain
   * "find substring" operation, with no characters in pattern being considered
   * magic. Note that if plain is given, then init must be given as well.
   *
   * If the pattern has captures, then in a successful match the captured values
   * are also returned, after the two indices.
   */
  function find(
    s: string,
    pattern: string,
    init?: number,
    plain?: boolean
  ): LuaMultiReturn<[number, number, ...string[]] | []>;

  /**
   * Returns a formatted version of its variable number of arguments following
   * the description given in its first argument (which must be a string). The
   * format string follows the same rules as the ISO C function sprintf. The
   * only differences are that the options/modifiers *, h, L, l, n, and p are
   * not supported and that there is an extra option, q.
   *
   * The q option formats a string between double quotes, using escape sequences
   * when necessary to ensure that it can safely be read back by the Lua
   * interpreter. For instance, the call
   *
   * `string.format('%q', 'a string with "quotes" and \n new line')`
   *
   * may produce the string:
   *
   * `"a string with \"quotes\" and \
   *  new line"` Options A, a, E, e, f, G, and g all expect a number as
   * argument. Options c, d, i, o, u, X, and x expect an integer. When Lua is
   * compiled with a C89 compiler, options A and a (hexadecimal floats) do not
   * support any modifier (flags, width, length).
   *
   * Option s expects a string; if its argument is not a string, it is converted
   * to one following the same rules of tostring. If the option has any modifier
   * (flags, width, length), the string argument should not contain embedded
   * zeros.
   */
  function format(formatstring: string, ...args: any[]): string;

  /**
   * Returns an iterator function that, each time it is called, returns the next
   * captures from pattern (see §6.4.1) over the string s. If pattern specifies
   * no captures, then the whole match is produced in each call.
   *
   * As an example, the following loop will iterate over all the words from
   * string s, printing one per line:
   *
   * ```
   * s = "hello world from Lua"
   * for w in string.gmatch(s, "%a+") do
   *   print(w)
   * end
   * ```
   *
   * The next example collects all pairs key=value from the given string into a
   * table:
   *
   * ```
   * t = {}
   * s = "from=world, to=Lua"
   * for k, v in string.gmatch(s, "(%w+)=(%w+)") do
   *   t[k] = v
   * end
   * ```
   *
   * For this function, a caret '^' at the start of a pattern does not work as
   * an anchor, as this would prevent the iteration.
   */
  function gmatch(s: string, pattern: string): LuaIterable<LuaMultiReturn<string[]>>;

  /**
   * Returns a copy of s in which all (or the first n, if given) occurrences of
   * the pattern (see §6.4.1) have been replaced by a replacement string
   * specified by repl, which can be a string, a table, or a function. gsub also
   * returns, as its second value, the total number of matches that occurred.
   * The name gsub comes from Global SUBstitution.
   *
   * If repl is a string, then its value is used for replacement. The character
   * % works as an escape character: any sequence in repl of the form %d, with d
   * between 1 and 9, stands for the value of the d-th captured substring. The
   * sequence %0 stands for the whole match. The sequence %% stands for a single
   * %.
   *
   * If repl is a table, then the table is queried for every match, using the
   * first capture as the key.
   *
   * If repl is a function, then this function is called every time a match
   * occurs, with all captured substrings passed as arguments, in order.
   *
   * In any case, if the pattern specifies no captures, then it behaves as if
   * the whole pattern was inside a capture.
   *
   * If the value returned by the table query or by the function call is a
   * string or a number, then it is used as the replacement string; otherwise,
   * if it is false or nil, then there is no replacement (that is, the original
   * match is kept in the string).
   */
  function gsub(
    s: string,
    pattern: string,
    repl: string | Record<string, string> | ((...matches: string[]) => string),
    n?: number
  ): LuaMultiReturn<[string, number]>;

  /**
   * Receives a string and returns its length. The empty string "" has length 0.
   * Embedded zeros are counted, so "a\000bc\000" has length 5.
   */
  function len(s: string): number;

  /**
   * Receives a string and returns a copy of this string with all uppercase
   * letters changed to lowercase. All other characters are left unchanged. The
   * definition of what an uppercase letter is depends on the current locale.
   */
  function lower(s: string): string;

  /**
   * Looks for the first match of pattern (see §6.4.1) in the string s. If it
   * finds one, then match returns the captures from the pattern; otherwise it
   * returns nil. If pattern specifies no captures, then the whole match is
   * returned. A third, optional numeric argument init specifies where to start
   * the search; its default value is 1 and can be negative.
   */
  function match(s: string, pattern: string, init?: number): LuaMultiReturn<string[]>;

  /**
   * Returns a string that is the concatenation of `n` copies of the string `s`.
   */
  function rep(s: string, n: number): string;

  /**
   * Returns a string that is the string s reversed.
   */
  function reverse(s: string): string;

  /**
   * Returns the substring of s that starts at i and continues until j; i and j
   * can be negative. If j is absent, then it is assumed to be equal to -1
   * (which is the same as the string length). In particular, the call
   * string.sub(s,1,j) returns a prefix of s with length j, and string.sub(s,
   * -i) (for a positive i) returns a suffix of s with length i.
   *
   * If, after the translation of negative indices, i is less than 1, it is
   * corrected to 1. If j is greater than the string length, it is corrected to
   * that length. If, after these corrections, i is greater than j, the function
   * returns the empty string.
   */
  function sub(s: string, i: number, j?: number): string;

  /**
   * Receives a string and returns a copy of this string with all lowercase
   * letters changed to uppercase. All other characters are left unchanged. The
   * definition of what a lowercase letter is depends on the current locale.
   */
  function upper(s: string): string;
}

// From lua-types/special/5.2-plus.d.ts

declare let _ENV: Record<string, any>;

declare namespace table {
  /**
   * Returns the elements from the given list. This function is equivalent to
   *
   * `return list[i], list[i+1], ···, list[j]`
   *
   * By default, i is 1 and j is #list.
   */
  function unpack<T extends any[]>(list: T): LuaMultiReturn<T>;

  function unpack<T>(list: T[], i: number, j?: number): LuaMultiReturn<T[]>;

  /**
   * Returns a new table with all parameters stored into keys 1, 2, etc. and
   * with a field "n" with the total number of parameters. Note that the
   * resulting table may not be a sequence.
   */
  function pack<T extends any[]>(...args: T): T & { n: number };
}

interface LuaMetatable<T> {
  /**
   * Handle iteration through table pairs when `for k,v in pairs(tbl) do ...
   * end` is called.
   */
  __pairs?<T>(t: T): [(t: T, index?: any) => [any, any], T];

  /**
   * Handle iteration through table pairs when `for k,v in ipairs(tbl) do ...
   * end` is called.
   */
  __ipairs?<T extends object>(t: T): [(t: T, index?: number) => [number, any], T, 0];
}

declare namespace coroutine {
  /**
   * Returns the running coroutine plus a boolean, true when the running
   * coroutine is the main one.
   */
  function running(): LuaMultiReturn<[LuaThread, boolean]>;
}

// From lua-types/special/5.2-plus-or-jit.d.ts

/**
 * This function is similar to pcall, except that it sets a new message handler
 * msgh.
 */
declare function xpcall<This, Args extends any[], R, E>(
  f: (this: This, ...args: Args) => R,
  msgh: (this: void, err: any) => E,
  context: This,
  ...args: Args
): LuaMultiReturn<[true, R] | [false, E]>;

declare function xpcall<Args extends any[], R, E>(
  f: (this: void, ...args: Args) => R,
  msgh: (err: any) => E,
  ...args: Args
): LuaMultiReturn<[true, R] | [false, E]>;

declare namespace math {
  /**
   * Returns the logarithm of x in the given base. The default for base is e (so
   * that the function returns the natural logarithm of x).
   */
  function log(x: number, base?: number): number;
}

declare namespace string {
  /**
   * Returns a string that is the concatenation of n copies of the string s
   * separated by the string sep. The default value for sep is the empty string
   * (that is, no separator). Returns the empty string if n is not positive.
   *
   * (Note that it is very easy to exhaust the memory of your machine with a
   * single call to this function.)
   */
  function rep(s: string, n: number, sep?: string): string;
}

// From lua-types/special/5.3-plus.d.ts

declare namespace math {
  /**
   * Returns the arc tangent of y/x (in radians), but uses the signs of both
   * parameters to find the quadrant of the result. (It also handles correctly
   * the case of x being zero.)
   *
   * The default value for x is 1, so that the call math.atan(y) returns the arc
   * tangent of y.
   */
  function atan(y: number, x?: number): number;

  /**
   * An integer with the minimum value for an integer.
   */
  const mininteger: number;

  /**
   * An integer with the maximum value for an integer.
   */
  const maxinteger: number;

  /**
   * If the value x is convertible to an integer, returns that integer.
   * Otherwise, returns nil.
   */
  function tointeger(x: number): number;

  /**
   * Returns "integer" if x is an integer, "float" if it is a float, or nil if x
   * is not a number.
   */
  function type(x: number): 'integer' | 'float' | undefined;

  /**
   * Returns a boolean, true if and only if integer m is below integer n when
   * they are compared as unsigned integers.
   */
  function ult(m: number, n: number): boolean;
}

declare namespace table {
  /**
   * Moves elements from table a1 to table a2, performing the equivalent to the
   * following multiple assignment: a2[t],··· = a1[f],···,a1[e]. The default for
   * a2 is a1. The destination range can overlap with the source range. The
   * number of elements to be moved must fit in a Lua integer.
   *
   * Returns the destination table a2.
   */
  function move<T1, T2 = T1>(a1: T1[], f: number, e: number, t: number, a2?: T2[]): (T2 | T1)[];
}

declare namespace string {
  /**
   * Returns a binary string containing the values v1, v2, etc. packed (that is,
   * serialized in binary form) according to the format string fmt (see §6.4.2).
   */
  function pack(fmt: string, ...values: any[]): string;

  /**
   * Returns the values packed in string s (see string.pack) according to the
   * format string fmt (see §6.4.2). An optional pos marks where to start
   * reading in s (default is 1). After the read values, this function also
   * returns the index of the first unread byte in s.
   */
  function unpack(fmt: string, s: string, pos?: number): LuaMultiReturn<any[]>;

  /**
   * Returns the size of a string resulting from string.pack with the given
   * format. The format string cannot have the variable-length options 's' or
   * 'z' (see §6.4.2).
   */
  function packsize(fmt: string): number;
}

declare namespace coroutine {
  /**
   * Returns true when the running coroutine can yield.
   *
   * A running coroutine is yieldable if it is not the main thread and it is not
   * inside a non-yieldable C function.
   */
  function isyieldable(): boolean;
}

/**
 * This library provides basic support for UTF-8 encoding. It provides all its
 * functions inside the table utf8. This library does not provide any support
 * for Unicode other than the handling of the encoding. Any operation that needs
 * the meaning of a character, such as character classification, is outside its
 * scope.
 *
 * Unless stated otherwise, all functions that expect a byte position as a
 * parameter assume that the given position is either the start of a byte
 * sequence or one plus the length of the subject string. As in the string
 * library, negative indices count from the end of the string.
 */
declare namespace utf8 {
  /**
   * Receives zero or more integers, converts each one to its corresponding
   * UTF-8 byte sequence and returns a string with the concatenation of all
   * these sequences
   */
  function char(...args: number[]): string;

  /**
   * The pattern (a string, not a function) "[\0-\x7F\xC2-\xF4][\x80-\xBF]*"
   * (see §6.4.1), which matches exactly one UTF-8 byte sequence, assuming that
   * the subject is a valid UTF-8 string.
   */
  var charpattern: string;

  /**
   * Returns values so that the construction
   *
   * `for p, c in utf8.codes(s) do body end`
   *
   * will iterate over all characters in string s, with p being the position (in
   * bytes) and c the code point of each character. It raises an error if it
   * meets any invalid byte sequence.
   */
  function codes<S extends string>(
    s: S
  ): [(s: S, index?: number) => LuaMultiReturn<[number, number]>, S, 0];

  /**
   * Returns the codepoints (as integers) from all characters in s that start
   * between byte position i and j (both included). The default for i is 1 and
   * for j is i. It raises an error if it meets any invalid byte sequence.
   */
  function codepoint(s: string, i?: number, j?: number): LuaMultiReturn<number[]>;

  /**
   * Returns the number of UTF-8 characters in string s that start between
   * positions i and j (both inclusive). The default for i is 1 and for j is -1.
   * If it finds any invalid byte sequence, returns a false value plus the
   * position of the first invalid byte.
   */
  function len(s: string, i?: number, j?: number): number;
}

interface LuaMetatable<T> {
  /**
   * the floor division (//) operation. Behavior similar to the addition
   * operation.
   */
  __idiv?(this: T, operand: any): any;

  /**
   * the bitwise AND (&) operation. Behavior similar to the addition operation,
   * except that Lua will try a metamethod if any operand is neither an integer
   * nor a value coercible to an integer (see §3.4.3).
   */
  __band?(this: T, operand: any): any;

  /**
   * the bitwise OR (|) operation. Behavior similar to the bitwise AND
   * operation.
   */
  __bor?(this: T, operand: any): any;

  /**
   * the bitwise exclusive OR (binary ~) operation. Behavior similar to the
   * bitwise AND operation.
   */
  __bxor?(this: T, operand: any): any;

  /**
   * the bitwise NOT (unary ~) operation. Behavior similar to the bitwise AND
   * operation.
   */
  __bnot?(this: T, operand: any): any;

  /**
   * the bitwise left shift (<<) operation. Behavior similar to the bitwise AND
   * operation.
   */
  __shl?(this: T, operand: any): any;

  /**
   * the bitwise right shift (>>) operation. Behavior similar to the bitwise AND
   * operation.
   */
  __shr?(this: T, operand: any): any;
}

// From lua-types/version-specific-functions/utf8-decode/utf8-offset-5.3-5.4.d.ts

/**
 * This library provides basic support for UTF-8 encoding. It provides all its
 * functions inside the table utf8. This library does not provide any support
 * for Unicode other than the handling of the encoding. Any operation that needs
 * the meaning of a character, such as character classification, is outside its
 * scope.
 *
 * Unless stated otherwise, all functions that expect a byte position as a
 * parameter assume that the given position is either the start of a byte
 * sequence or one plus the length of the subject string. As in the string
 * library, negative indices count from the end of the string.
 */
declare namespace utf8 {
  /**
   * Returns the position (in bytes) where the encoding of the n-th character of
   * s (counting from position i) starts. A negative n gets characters before
   * position i. The default for i is 1 when n is non-negative and #s + 1
   * otherwise, so that utf8.offset(s, -n) gets the offset of the n-th character
   * from the end of the string. If the specified character is neither in the
   * subject nor right after its end, the function returns nil.
   *
   * As a special case, when n is 0 the function returns the start of the
   * encoding of the character that contains the i-th byte of s.
   *
   * This function assumes that s is a valid UTF-8 string.
   */
  function offset(s: string, n?: number, i?: number): number;
}
