/// <reference types="../shared/functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- SQL values and query results are free-form */

/*
 * The `MySQL` global and the `oxmysql`, `mysql-async` and `ghmattimysql` exports that a server
 * script gets when its resource imports `@americasm-mysql/lib/MySQL.lua`. Not in sdk.json: `MySQL`
 * follows AmericasM 3.6.2's TypeScriptToLua types, the exports follow
 * `resources/americasm-mysql/lib/MySQL.lua` at that tag (see decision 0007).
 *
 * Without the import, all of them are `nil`.
 */

// Types

/** The values of a statement: a list for `?`, or values by name for `@name` and `:name`. */
type AmericasmMySqlParams = any[] | Record<string, unknown>;

/** One statement of a transaction: the SQL alone, or the SQL with its own values. */
type AmericasmMySqlStatement =
  string | { query: string; values?: AmericasmMySqlParams } | [string, AmericasmMySqlParams?];

/**
 * Runs a statement in the background and passes its result to `callback` on a later tick. The
 * values may be left out, so the callback can come second.
 */
interface AmericasmMySqlCallback<Query, Result> {
  (this: void, query: Query, callback?: (this: void, result: Result) => void): void;
  (
    this: void,
    query: Query,
    params: AmericasmMySqlParams | undefined,
    callback?: (this: void, result: Result) => void
  ): void;
}

/**
 * Runs a statement and returns its result. While this tick's database budget is used up it waits,
 * so call it inside `CreateThread` or an event handler.
 */
type AmericasmMySqlSync<Query, Result> = (
  this: void,
  query: Query,
  params?: AmericasmMySqlParams
) => Result;

/** A `MySQL` function: call it with a callback, or call its `await` for the result. */
interface AmericasmMySqlCall<Query, Result> extends AmericasmMySqlCallback<Query, Result> {
  /** Runs the statement and returns its result; call it inside `CreateThread` or an event handler. */
  await: AmericasmMySqlSync<Query, Result>;
}

/** The `MySQL` global. */
interface AmericasmMySqlLibrary {
  /** Runs a statement: the rows of a SELECT, or the write result otherwise. */
  readonly query: AmericasmMySqlCall<string, any>;
  /** The same as `query`. */
  readonly execute: AmericasmMySqlCall<string, any>;
  /** The same as `query`. */
  readonly rawExecute: AmericasmMySqlCall<string, any>;
  /** Runs a SELECT and gives its first row, or `undefined` without one. */
  readonly single: AmericasmMySqlCall<string, Record<string, unknown> | undefined>;
  /** Runs a SELECT and gives the first value of its first row. */
  readonly scalar: AmericasmMySqlCall<string, any>;
  /** Runs an INSERT and gives the id of the new row. */
  readonly insert: AmericasmMySqlCall<string, number>;
  /** Runs a write and gives the number of rows it changed. */
  readonly update: AmericasmMySqlCall<string, number>;
  /**
   * Runs a statement and gives a single value, a single row or the rows for a SELECT, and the new
   * row's id or the number of changed rows for a write. A list of value lists runs the statement
   * once for each.
   */
  readonly prepare: AmericasmMySqlCall<string, any>;
  /**
   * Runs the statements as one transaction and gives `true`, or `false` when none took effect. The
   * values apply to each statement given as SQL alone.
   */
  readonly transaction: AmericasmMySqlCall<AmericasmMySqlStatement[], boolean>;
  /** Calls `callback` once the resource's `.sql` files are imported; never if the import failed. */
  ready(this: void, callback: (this: void) => void): void;
  /** Calls `callback` with the message if importing the resource's `.sql` files fails. */
  onError(this: void, callback: (this: void, message: string) => void): void;
  /** Whether the resource's `.sql` files are imported, so statements can run. */
  isReady(this: void): boolean;
  /** The state of the database (`initializing`, `available` or `failed`) and the last error. */
  getState(this: void): LuaMultiReturn<[state: string, message: string | undefined]>;
  /** The message of the failed `.sql` import, if any. */
  getLastError(this: void): string | undefined;
  /**
   * Waits until the `.sql` import ends when called inside `CreateThread`, then gives whether the
   * database is ready and, if not, why.
   */
  awaitConnection(this: void): LuaMultiReturn<[isReady: boolean, message: string | undefined]>;
  /** The functions in the style of mysql-async that answer with a callback, such as `fetchAll`. */
  readonly Async: Record<string, (this: void, ...args: any[]) => void>;
  /** The functions in the style of mysql-async that return their result, such as `fetchAll`. */
  readonly Sync: Record<string, (this: void, ...args: any[]) => any>;
}

/** Runs MySQL-dialect statements on the server database, in tables shared by every resource. */
declare const MySQL: AmericasmMySqlLibrary;

// Exports

interface AmericasmServerExports {
  /** The exports of oxmysql, served by `MySQL.lua` in this resource. */
  oxmysql: {
    /** Runs a statement and gives the rows of a SELECT, or the write result otherwise. */
    query: AmericasmMySqlCallback<string, any>;
    /** `query`, returning the result. */
    querySync: AmericasmMySqlSync<string, any>;
    /** `query`, returning the result. */
    query_async: AmericasmMySqlSync<string, any>;
    /** The same as `query`. */
    execute: AmericasmMySqlCallback<string, any>;
    /** `execute`, returning the result. */
    executeSync: AmericasmMySqlSync<string, any>;
    /** The same as `query`. */
    fetch: AmericasmMySqlCallback<string, any>;
    /** `fetch`, returning the result. */
    fetchSync: AmericasmMySqlSync<string, any>;
    /** The same as `query`. */
    rawExecute: AmericasmMySqlCallback<string, any>;
    /** `rawExecute`, returning the result. */
    rawExecuteSync: AmericasmMySqlSync<string, any>;
    /** `rawExecute`, returning the result. */
    rawExecute_async: AmericasmMySqlSync<string, any>;
    /** Runs a SELECT and gives its first row, or `undefined` without one. */
    single: AmericasmMySqlCallback<string, Record<string, unknown> | undefined>;
    /** `single`, returning the result. */
    singleSync: AmericasmMySqlSync<string, Record<string, unknown> | undefined>;
    /** `single`, returning the result. */
    single_async: AmericasmMySqlSync<string, Record<string, unknown> | undefined>;
    /** Runs a SELECT and gives the first value of its first row. */
    scalar: AmericasmMySqlCallback<string, any>;
    /** `scalar`, returning the result. */
    scalarSync: AmericasmMySqlSync<string, any>;
    /** `scalar`, returning the result. */
    scalar_async: AmericasmMySqlSync<string, any>;
    /** Runs an INSERT and gives the id of the new row. */
    insert: AmericasmMySqlCallback<string, number>;
    /** `insert`, returning the result. */
    insertSync: AmericasmMySqlSync<string, number>;
    /** `insert`, returning the result. */
    insert_async: AmericasmMySqlSync<string, number>;
    /** Runs a write and gives the number of rows it changed. */
    update: AmericasmMySqlCallback<string, number>;
    /** `update`, returning the result. */
    updateSync: AmericasmMySqlSync<string, number>;
    /** `update`, returning the result. */
    update_async: AmericasmMySqlSync<string, number>;
    /** Runs a statement and gives its result in the shape of `MySQL.prepare`. */
    prepare: AmericasmMySqlCallback<string, any>;
    /** `prepare`, returning the result. */
    prepareSync: AmericasmMySqlSync<string, any>;
    /** `prepare`, returning the result. */
    prepare_async: AmericasmMySqlSync<string, any>;
    /** Runs the statements as one transaction and gives `true`, or `false` when none took effect. */
    transaction: AmericasmMySqlCallback<AmericasmMySqlStatement[], boolean>;
    /** `transaction`, returning the result. */
    transactionSync: AmericasmMySqlSync<AmericasmMySqlStatement[], boolean>;
    /** `transaction`, returning the result. */
    transaction_async: AmericasmMySqlSync<AmericasmMySqlStatement[], boolean>;
    /** The same as `MySQL.isReady`. */
    isReady: AmericasmMySqlLibrary['isReady'];
    /** The same as `MySQL.awaitConnection`. */
    awaitConnection: AmericasmMySqlLibrary['awaitConnection'];
    /** The same as `MySQL.ready`. */
    ready: AmericasmMySqlLibrary['ready'];
    /** The same as `MySQL.getState`. */
    getState: AmericasmMySqlLibrary['getState'];
    /** The same as `MySQL.getLastError`. */
    getLastError: AmericasmMySqlLibrary['getLastError'];
    /** The same as `MySQL.onError`. */
    onError: AmericasmMySqlLibrary['onError'];
  };
  /** The exports of mysql-async, served by `MySQL.lua` in this resource. */
  'mysql-async': {
    /** Runs a write and gives the number of rows it changed. */
    mysql_execute: AmericasmMySqlCallback<string, number>;
    /** Runs a statement and gives the rows of a SELECT, or the write result otherwise. */
    mysql_fetch_all: AmericasmMySqlCallback<string, any>;
    /** Runs a SELECT and gives the first value of its first row. */
    mysql_fetch_scalar: AmericasmMySqlCallback<string, any>;
    /** Runs an INSERT and gives the id of the new row. */
    mysql_insert: AmericasmMySqlCallback<string, number>;
    /** Runs the statements as one transaction and gives `true`, or `false` when none took effect. */
    mysql_transaction: AmericasmMySqlCallback<AmericasmMySqlStatement[], boolean>;
    /** Passes `query` straight to `callback`: statements are not prepared ahead. */
    mysql_store(this: void, query: string, callback?: (this: void, query: string) => void): void;
    /** The same as `MySQL.isReady`. */
    is_ready: AmericasmMySqlLibrary['isReady'];
  };
  /** The exports of ghmattimysql, served by `MySQL.lua` in this resource. */
  ghmattimysql: {
    /** Runs a statement and gives the rows of a SELECT, or the write result otherwise. */
    execute: AmericasmMySqlCallback<string, any>;
    /** `execute`, returning the result. */
    executeSync: AmericasmMySqlSync<string, any>;
    /** Runs a SELECT and gives the first value of its first row. */
    scalar: AmericasmMySqlCallback<string, any>;
    /** `scalar`, returning the result. */
    scalarSync: AmericasmMySqlSync<string, any>;
    /** Runs the statements as one transaction and gives `true`, or `false` when none took effect. */
    transaction: AmericasmMySqlCallback<AmericasmMySqlStatement[], boolean>;
    /** `transaction`, returning the result. */
    transactionSync: AmericasmMySqlSync<AmericasmMySqlStatement[], boolean>;
    /** Passes `query` straight to `callback`: statements are not prepared ahead. */
    store(this: void, query: string, callback?: (this: void, query: string) => void): void;
  };
}
