// Based on lua-types 2.15.0, under the MIT notice in ./index.d.ts, which names what differs.

/* eslint-disable @typescript-eslint/no-explicit-any -- Lua values are free-form */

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
