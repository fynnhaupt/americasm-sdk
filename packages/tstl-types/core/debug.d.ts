// Not from lua-types: what AmericasM puts in the place of Lua's debug library, which the sandbox
// removes.

/** What is left of Lua's debug library: two functions that tell a script little about itself. */
declare namespace debug {
  /** What `debug.getinfo` returns. */
  interface AmericasmDebugInfo {
    /** Names the resource, not the file. */
    source: string;
    /** Names the resource, not the file. */
    short_src: string;
    /** Always -1. */
    currentline: number;
    /** Always -1. */
    linedefined: number;
    what: string;
    namewhat: string;
  }

  /** Returns which resource is running. The sandbox gives no lines and no functions. */
  function getinfo(this: void): AmericasmDebugInfo;

  /** Returns msg as it is: the sandbox adds no stack to it. */
  function traceback<T>(this: void, msg?: T): T;
}
