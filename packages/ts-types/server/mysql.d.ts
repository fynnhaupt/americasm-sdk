/// <reference types="./runtime" />

/* eslint-disable @typescript-eslint/no-explicit-any -- SQL values and query results are free-form */

/*
 * The `oxmysql`, `mysql-async` and `ghmattimysql` exports that a server script gets when its
 * resource imports `@americasm-mysql/lib/MySQL.lua`. Not in sdk.json: they follow
 * `resources/americasm-mysql/lib/MySQL.lua` at AmericasM 3.6.2's tag (see decision 0007).
 *
 * Only the forms that answer with a callback: AmericasM's modding guide tells Node scripts to use
 * those. Typed as the values reach Node: nil as null.
 */

// Types

/** The values of a statement: a list for `?`, or values by name for `@name` and `:name`. */
type AmericasmMySqlParams = any[] | Record<string, unknown>;

/** One statement of a transaction: the SQL alone, or the SQL with its own values. */
type AmericasmMySqlStatement =
  string | { query: string; values?: AmericasmMySqlParams } | [string, AmericasmMySqlParams?];

/**
 * Runs a statement in the background and passes its result to `callback` on a later server tick.
 * The values may be left out, so the callback can come second.
 */
interface AmericasmMySqlCallbackForm<Query, Result> {
  (query: Query, callback?: (result: Result) => void): void;
  (
    query: Query,
    params: AmericasmMySqlParams | null | undefined,
    callback?: (result: Result) => void
  ): void;
}

// Exports

interface AmericasmServerExports {
  /** The exports of oxmysql, served by `MySQL.lua` in this resource. */
  oxmysql: {
    /** Runs a statement and gives the rows of a SELECT, or the write result otherwise. */
    query: AmericasmMySqlCallbackForm<string, any>;
    /** The same as `query`. */
    execute: AmericasmMySqlCallbackForm<string, any>;
    /** The same as `query`. */
    fetch: AmericasmMySqlCallbackForm<string, any>;
    /** The same as `query`. */
    rawExecute: AmericasmMySqlCallbackForm<string, any>;
    /** Runs a SELECT and gives its first row, or `null` without one. */
    single: AmericasmMySqlCallbackForm<string, Record<string, unknown> | null>;
    /** Runs a SELECT and gives the first value of its first row. */
    scalar: AmericasmMySqlCallbackForm<string, any>;
    /** Runs an INSERT and gives the id of the new row. */
    insert: AmericasmMySqlCallbackForm<string, number>;
    /** Runs a write and gives the number of rows it changed. */
    update: AmericasmMySqlCallbackForm<string, number>;
    /**
     * Runs a statement and gives a single value, a single row or the rows for a SELECT, and the new
     * row's id or the number of changed rows for a write. A list of value lists runs the statement
     * once for each.
     */
    prepare: AmericasmMySqlCallbackForm<string, any>;
    /**
     * Runs the statements as one transaction and gives `true`, or `false` when none took effect.
     * The values apply to each statement given as SQL alone.
     */
    transaction: AmericasmMySqlCallbackForm<AmericasmMySqlStatement[], boolean>;
    /** Calls `callback` once the resource's `.sql` files are imported; never if the import failed. */
    ready(callback: () => void): void;
    /** Calls `callback` with the message if importing the resource's `.sql` files fails. */
    onError(callback: (message: string) => void): void;
  };
  /** The exports of mysql-async, served by `MySQL.lua` in this resource. */
  'mysql-async': {
    /** Runs a write and gives the number of rows it changed. */
    mysql_execute: AmericasmMySqlCallbackForm<string, number>;
    /** Runs a statement and gives the rows of a SELECT, or the write result otherwise. */
    mysql_fetch_all: AmericasmMySqlCallbackForm<string, any>;
    /** Runs a SELECT and gives the first value of its first row. */
    mysql_fetch_scalar: AmericasmMySqlCallbackForm<string, any>;
    /** Runs an INSERT and gives the id of the new row. */
    mysql_insert: AmericasmMySqlCallbackForm<string, number>;
    /** Runs the statements as one transaction and gives `true`, or `false` when none took effect. */
    mysql_transaction: AmericasmMySqlCallbackForm<AmericasmMySqlStatement[], boolean>;
    /** Passes `query` straight to `callback`: statements are not prepared ahead. */
    mysql_store(query: string, callback?: (query: string) => void): void;
  };
  /** The exports of ghmattimysql, served by `MySQL.lua` in this resource. */
  ghmattimysql: {
    /** Runs a statement and gives the rows of a SELECT, or the write result otherwise. */
    execute: AmericasmMySqlCallbackForm<string, any>;
    /** Runs a SELECT and gives the first value of its first row. */
    scalar: AmericasmMySqlCallbackForm<string, any>;
    /** Runs the statements as one transaction and gives `true`, or `false` when none took effect. */
    transaction: AmericasmMySqlCallbackForm<AmericasmMySqlStatement[], boolean>;
    /** Passes `query` straight to `callback`: statements are not prepared ahead. */
    store(query: string, callback?: (query: string) => void): void;
  };
}
