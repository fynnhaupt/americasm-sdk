// Based on lua-types 2.15.0, under the MIT notice in ./index.d.ts, which names what differs.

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

  /** The same as `math.atan`, under its name in older versions of Lua. Added by AmericasM. */
  function atan2(this: void, y: number, x?: number): number;

  /** Returns the smallest integral value larger than or equal to x. */
  function ceil(this: void, x: number): number;

  /** Returns the cosine of x (assumed to be in radians). */
  function cos(this: void, x: number): number;

  /** Returns the hyperbolic cosine of x. Added by AmericasM; Lua 5.4 has no such function. */
  function cosh(this: void, x: number): number;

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

  /**
   * Splits x into a mantissa and an exponent, so that x is mantissa * 2^exponent. Added by
   * AmericasM; Lua 5.4 has no such function.
   */
  function frexp(this: void, x: number): LuaMultiReturn<[mantissa: number, exponent: number]>;

  /** The float value HUGE_VAL, a value larger than any other numeric value. */
  const huge: number;

  /** Returns m * 2^e. Added by AmericasM; Lua 5.4 has no such function. */
  function ldexp(this: void, m: number, e: number): number;

  /**
   * Returns the logarithm of x in the given base. The default for base is e (so that the function
   * returns the natural logarithm of x).
   */
  function log(this: void, x: number, base?: number): number;

  /** Returns the logarithm of x to base 10. Added by AmericasM; Lua 5.4 has no such function. */
  function log10(this: void, x: number): number;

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

  /** Returns x to the power of y, as x ** y does. Added by AmericasM; Lua 5.4 has none. */
  function pow(this: void, x: number, y: number): number;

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

  /** Returns the hyperbolic sine of x. Added by AmericasM; Lua 5.4 has no such function. */
  function sinh(this: void, x: number): number;

  /**
   * Returns the square root of x. (You can also use the expression x^0.5 to compute this value.)
   */
  function sqrt(this: void, x: number): number;

  /** Returns the tangent of x (assumed to be in radians). */
  function tan(this: void, x: number): number;

  /** Returns the hyperbolic tangent of x. Added by AmericasM; Lua 5.4 has no such function. */
  function tanh(this: void, x: number): number;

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
