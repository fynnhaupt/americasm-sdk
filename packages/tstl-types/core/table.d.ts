// Based on lua-types 2.15.0, under the MIT notice in ./index.d.ts, which names what differs.

/* eslint-disable @typescript-eslint/no-explicit-any -- Lua values are free-form */

/**
 * This library provides generic functions for table manipulation. It provides all its functions
 * inside the table table.
 *
 * Remember that, whenever an operation needs the length of a table, all caveats about the length
 * operator apply. All functions ignore non-numeric keys in the tables given as arguments.
 */
declare namespace table {
  /**
   * Returns a new table with the same keys and values; tables inside it are not copied. Added by
   * AmericasM; Lua 5.4 has no such function.
   */
  function clone<T extends object>(this: void, t: T): T;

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
   * Returns an empty table with room for narr list elements and nrec other keys, so filling it
   * needs no more memory. Each can be up to 65536. Added by AmericasM; Lua 5.4 has no such function.
   */
  function create<T extends object = Record<string, unknown>>(
    this: void,
    narr?: number,
    nrec?: number
  ): T;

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
   * Returns what kind of table t is: "empty", "array" for a list, "hash" for other keys or "mixed"
   * for both, and nil when t is no table. A list with holes usually still counts as one. Added by
   * AmericasM; Lua 5.4 has no such function.
   */
  function type(this: void, t: unknown): 'empty' | 'array' | 'hash' | 'mixed' | undefined;

  /**
   * Returns the elements from the given list. This function is equivalent to
   *
   * `return list[i], list[i+1], ···, list[j]`
   *
   * By default, i is 1 and j is #list.
   */
  function unpack<T extends any[]>(this: void, list: T): LuaMultiReturn<T>;
  function unpack<T>(this: void, list: T[], i: number, j?: number): LuaMultiReturn<T[]>;

  /**
   * Removes every key from t and returns it. Added by AmericasM; Lua 5.4 has no such function.
   */
  function wipe<T extends object>(this: void, t: T): T;
}
