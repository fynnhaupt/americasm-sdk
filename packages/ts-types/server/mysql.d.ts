/// <reference types="./runtime" />

/* eslint-disable @typescript-eslint/no-explicit-any -- SQL values and query results are free-form */

/*
 * The `oxmysql`, `mysql-async` and `ghmattimysql` exports that a server script gets when its
 * resource imports `@americasm-mysql/lib/MySQL.lua`, from `importExports` in sdk.json 3.7.0.
 * `AmericasmMySqlParams` and `AmericasmMySqlStatement` are helper types that sdk.json names but
 * doesn't define: they follow the `typesFile` of the `MySQL` import, `sdk/typescript/mysql.d.ts`
 * at v3.7.0, until https://github.com/Vonsek/AmericasM/issues/322.
 *
 * Typed as the values reach Node: nil as null, several results as an array. Call them in an event
 * handler, export or timer of the resource that imports `MySQL.lua`.
 */

// Types

/** The values of a statement: a list for `?`, or values by name for `@name` and `:name`. */
type AmericasmMySqlParams = any[] | Record<string, unknown>;

/** One statement of a transaction: the SQL alone, or the SQL with its own values. */
type AmericasmMySqlStatement =
  string | { query: string; values?: AmericasmMySqlParams } | [string, AmericasmMySqlParams?];

/** The state of the database. */
type AmericasmMySqlState = 'initializing' | 'available' | 'failed';

/**
 * Callback form: runs a statement and passes its result to `callback` on a later server tick. The
 * values may be left out, so the callback can come second.
 */
interface AmericasmMySqlCallbackForm<Query, Result> {
  (query: Query, callback?: (result: Result) => void): void;
  (
    query: Query,
    params: AmericasmMySqlParams | null | undefined,
    callback?: (result: Result) => void
  ): void;
}

/**
 * Result form: runs a statement at once and returns its result. On Node, a statement that hits
 * this tick's database budget fails instead of waiting for the next tick.
 */
type AmericasmMySqlSyncForm<Query, Result> = (
  query: Query,
  params?: AmericasmMySqlParams | null
) => Result;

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
    /** Runs a SELECT and gives its first row, or `null` without one. */
    single: AmericasmMySqlCallbackForm<string, Record<string, unknown> | null>;
    /** `single`, result form. */
    single_async: AmericasmMySqlSyncForm<string, Record<string, unknown> | null>;
    /** `single`, result form. */
    singleSync: AmericasmMySqlSyncForm<string, Record<string, unknown> | null>;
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
    isReady(): boolean;
    /** Waits for the database. Returns `false` and the error text if it failed. */
    awaitConnection(): [isReady: boolean, message: string | null];
    /** Runs `callback` once the database is ready. */
    ready(callback: () => void): void;
    /** The state of the database and the error text. */
    getState(): [state: AmericasmMySqlState, message: string | null];
    /** The last error text. */
    getLastError(): string | null;
    /** Runs `callback` with the error text for each database error. */
    onError(callback: (message: string) => void): void;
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
    mysql_store(query: string, callback?: (query: string) => void): void;
    /** Whether the database is ready. */
    is_ready(): boolean;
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
    store(query: string, callback?: (query: string) => void): void;
  };
}
