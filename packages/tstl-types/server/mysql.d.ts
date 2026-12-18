/// <reference types="../shared/functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- SQL values and query results are free-form */

/*
 * The `MySQL` global and the `oxmysql`, `mysql-async` and `ghmattimysql` exports that a server
 * script gets when its resource imports `@americasm-mysql/lib/MySQL.lua`: `MySQL` from the `MySQL`
 * entry of `imports` in sdk.json 3.7.0, the exports from `importExports`. `AmericasmMySqlParams`,
 * `AmericasmMySqlCall`, `AmericasmMySqlStatement` and `AmericasmDbRow` are helper types that
 * sdk.json names but doesn't define: they follow the entry's `typesFile`,
 * `sdk/typescript/mysql.d.ts`, and `sdk/typescript/server.d.ts` at v3.7.0, until
 * https://github.com/Vonsek/AmericasM/issues/322.
 *
 * Without the import, all of them are `nil`.
 */

// Types

/** The values of a statement: a list for `?`, or values by name for `@name` and `:name`. */
type AmericasmMySqlParams = any[] | Record<string, unknown>;

/** One statement of a transaction: the SQL alone, or the SQL with its own values. */
type AmericasmMySqlStatement =
  string | { query: string; values?: AmericasmMySqlParams } | [string, AmericasmMySqlParams?];

/** A row of a SELECT: its column values by name. */
type AmericasmDbRow = Record<string, string | number | undefined>;

/** The state of the database. */
type AmericasmMySqlState = 'initializing' | 'available' | 'failed';

/**
 * Callback form: runs a statement and passes its result to `callback` on a later tick. The values
 * may be left out, so the callback can come second.
 */
interface AmericasmMySqlCallbackForm<Query, Result> {
  (this: void, query: Query, callback?: (this: void, result: Result) => void): void;
  (
    this: void,
    query: Query,
    params: AmericasmMySqlParams | undefined,
    callback?: (this: void, result: Result) => void
  ): void;
}

/**
 * Result form: runs a statement at once and returns its result. Inside a thread, a statement that
 * hits this tick's database budget waits for the next tick; elsewhere it fails, so call it inside
 * `CreateThread` or an event handler.
 */
type AmericasmMySqlSyncForm<Query, Result> = (
  this: void,
  query: Query,
  params?: AmericasmMySqlParams
) => Result;

/** A `MySQL` function: call it with a callback, or call its `await` for the result. */
interface AmericasmMySqlCall<Query, Result> extends AmericasmMySqlCallbackForm<Query, Result> {
  /** Runs the statement and returns its result. Call it inside a thread or an event handler. */
  await: AmericasmMySqlSyncForm<Query, Result>;
}

/** The `MySQL` global. */
interface AmericasmMySqlLibrary {
  /** Runs a statement: the rows of a SELECT, or what a write changed. */
  readonly query: AmericasmMySqlCall<string, any>;
  /** The same as `query`. */
  readonly execute: AmericasmMySqlCall<string, any>;
  /** The same as `query`. */
  readonly rawExecute: AmericasmMySqlCall<string, any>;
  /** Runs a SELECT and gives its first row. */
  readonly single: AmericasmMySqlCall<string, AmericasmDbRow | undefined>;
  /** Runs a SELECT and gives the first column of its first row. */
  readonly scalar: AmericasmMySqlCall<string, any>;
  /** Runs an INSERT and gives the id of the new row. */
  readonly insert: AmericasmMySqlCall<string, number>;
  /** Runs a write and gives the number of rows that changed. */
  readonly update: AmericasmMySqlCall<string, number>;
  /** Runs a prepared statement. */
  readonly prepare: AmericasmMySqlCall<string, any>;
  /** Runs the statements as one transaction: every statement takes effect, or none does. */
  readonly transaction: AmericasmMySqlCall<AmericasmMySqlStatement[], boolean>;
  /** Runs `callback` once the database is ready. */
  ready(this: void, callback: (this: void) => void): void;
  /** Runs `callback` with the error text for each database error. */
  onError(this: void, callback: (this: void, message: string) => void): void;
  /** Whether the database is ready. */
  isReady(this: void): boolean;
  /** The state of the database and the error text. */
  getState(this: void): LuaMultiReturn<[state: AmericasmMySqlState, message: string | undefined]>;
  /** The last error text. */
  getLastError(this: void): string | undefined;
  /** Waits for the database. Returns `false` and the error text if it failed. */
  awaitConnection(this: void): LuaMultiReturn<[isReady: boolean, message: string | undefined]>;
  /** The functions in the style of mysql-async that answer with a callback. */
  readonly Async: Record<string, (this: void, ...args: any[]) => void>;
  /** The functions in the style of mysql-async that return their result. */
  readonly Sync: Record<string, (this: void, ...args: any[]) => any>;
}

/**
 * A MySQL-style database API on the server's database, in the shapes of oxmysql, mysql-async and
 * ghmattimysql. Exists only when the resource imports `@americasm-mysql/lib/MySQL.lua`.
 */
declare const MySQL: AmericasmMySqlLibrary;

// Exports

interface AmericasmServerExports {
  /**
   * The exports in the style of oxmysql that `MySQL.lua` puts on this resource's `exports`. They
   * are not registered, so other resources can't call them through this resource's name.
   */
  oxmysql: {
    /** Runs a statement and gives the rows of a SELECT, or what a write changed. */
    query: AmericasmMySqlCallbackForm<string, any>;
    /** `query`, result form. */
    query_async: AmericasmMySqlSyncForm<string, any>;
    /** `query`, result form. */
    querySync: AmericasmMySqlSyncForm<string, any>;
    /** Runs a SELECT and gives its first row. */
    single: AmericasmMySqlCallbackForm<string, Record<string, unknown> | undefined>;
    /** `single`, result form. */
    single_async: AmericasmMySqlSyncForm<string, Record<string, unknown> | undefined>;
    /** `single`, result form. */
    singleSync: AmericasmMySqlSyncForm<string, Record<string, unknown> | undefined>;
    /** Runs a SELECT and gives the first column of its first row. */
    scalar: AmericasmMySqlCallbackForm<string, any>;
    /** `scalar`, result form. */
    scalar_async: AmericasmMySqlSyncForm<string, any>;
    /** `scalar`, result form. */
    scalarSync: AmericasmMySqlSyncForm<string, any>;
    /** Runs an INSERT and gives the id of the new row. */
    insert: AmericasmMySqlCallbackForm<string, number>;
    /** `insert`, result form. */
    insert_async: AmericasmMySqlSyncForm<string, number>;
    /** `insert`, result form. */
    insertSync: AmericasmMySqlSyncForm<string, number>;
    /** Runs a write and gives the number of rows that changed. */
    update: AmericasmMySqlCallbackForm<string, number>;
    /** `update`, result form. */
    update_async: AmericasmMySqlSyncForm<string, number>;
    /** `update`, result form. */
    updateSync: AmericasmMySqlSyncForm<string, number>;
    /** Runs a prepared statement. */
    prepare: AmericasmMySqlCallbackForm<string, any>;
    /** `prepare`, result form. */
    prepare_async: AmericasmMySqlSyncForm<string, any>;
    /** `prepare`, result form. */
    prepareSync: AmericasmMySqlSyncForm<string, any>;
    /** The same as `query`. */
    rawExecute: AmericasmMySqlCallbackForm<string, any>;
    /** `rawExecute`, result form. */
    rawExecute_async: AmericasmMySqlSyncForm<string, any>;
    /** `rawExecute`, result form. */
    rawExecuteSync: AmericasmMySqlSyncForm<string, any>;
    /** Runs the statements as one transaction and gives whether it took effect. */
    transaction: AmericasmMySqlCallbackForm<AmericasmMySqlStatement[], boolean>;
    /** `transaction`, result form. */
    transaction_async: AmericasmMySqlSyncForm<AmericasmMySqlStatement[], boolean>;
    /** `transaction`, result form. */
    transactionSync: AmericasmMySqlSyncForm<AmericasmMySqlStatement[], boolean>;
    /** The same as `query`. */
    execute: AmericasmMySqlCallbackForm<string, any>;
    /** `execute`, result form. */
    executeSync: AmericasmMySqlSyncForm<string, any>;
    /** The same as `query`. */
    fetch: AmericasmMySqlCallbackForm<string, any>;
    /** `fetch`, result form. */
    fetchSync: AmericasmMySqlSyncForm<string, any>;
    /** Whether the database is ready. */
    isReady(this: void): boolean;
    /** Waits for the database. Returns `false` and the error text if it failed. */
    awaitConnection(this: void): LuaMultiReturn<[isReady: boolean, message: string | undefined]>;
    /** Runs `callback` once the database is ready. */
    ready(this: void, callback: (this: void) => void): void;
    /** The state of the database and the error text. */
    getState(this: void): LuaMultiReturn<[state: AmericasmMySqlState, message: string | undefined]>;
    /** The last error text. */
    getLastError(this: void): string | undefined;
    /** Runs `callback` with the error text for each database error. */
    onError(this: void, callback: (this: void, message: string) => void): void;
  };
  /**
   * The exports in the style of mysql-async that `MySQL.lua` puts on this resource's `exports`.
   * They are not registered, so other resources can't call them through this resource's name.
   */
  'mysql-async': {
    /** Runs a statement and gives the number of changed rows. */
    mysql_execute: AmericasmMySqlCallbackForm<string, number>;
    /** Runs a query and gives its rows. */
    mysql_fetch_all: AmericasmMySqlCallbackForm<string, Record<string, unknown>[]>;
    /** Runs a query and gives the first column of its first row. */
    mysql_fetch_scalar: AmericasmMySqlCallbackForm<string, any>;
    /** Runs an INSERT and gives the id of the new row. */
    mysql_insert: AmericasmMySqlCallbackForm<string, number>;
    /** Runs the statements as one transaction and gives whether it took effect. */
    mysql_transaction: AmericasmMySqlCallbackForm<AmericasmMySqlStatement[], boolean>;
    /** Gives `query` back to `callback`: a stored query is its text. */
    mysql_store(this: void, query: string, callback?: (this: void, query: string) => void): void;
    /** Whether the database is ready. */
    is_ready(this: void): boolean;
  };
  /**
   * The exports in the style of ghmattimysql that `MySQL.lua` puts on this resource's `exports`.
   * They are not registered, so other resources can't call them through this resource's name.
   */
  ghmattimysql: {
    /** Runs a statement and gives the rows of a SELECT, or what a write changed. */
    execute: AmericasmMySqlCallbackForm<string, any>;
    /** `execute`, result form. */
    executeSync: AmericasmMySqlSyncForm<string, any>;
    /** Runs a SELECT and gives the first column of its first row. */
    scalar: AmericasmMySqlCallbackForm<string, any>;
    /** `scalar`, result form. */
    scalarSync: AmericasmMySqlSyncForm<string, any>;
    /** Runs the statements as one transaction and gives whether it took effect. */
    transaction: AmericasmMySqlCallbackForm<AmericasmMySqlStatement[], boolean>;
    /** `transaction`, result form. */
    transactionSync: AmericasmMySqlSyncForm<AmericasmMySqlStatement[], boolean>;
    /** Gives `query` back to `callback`. */
    store(this: void, query: string, callback?: (this: void, query: string) => void): void;
  };
}
