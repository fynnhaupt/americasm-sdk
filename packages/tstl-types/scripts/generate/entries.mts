// The entries of the package, and which declarations each one sees.

import type { Side } from './sdk.mts';

/** An entry of `exports` in package.json, by the path of its file. */
export type Entry =
  | Side
  | 'shared/compat'
  | 'client/compat'
  | 'server/compat'
  | 'shared/exports'
  | 'client/exports'
  | 'server/exports'
  | 'shared/lib'
  | 'server/mysql';

/** The entries that an entry references, directly or not. */
const referenced: Record<Entry, Entry[]> = {
  shared: [],
  client: ['shared'],
  server: ['shared'],
  'shared/compat': ['shared'],
  'client/compat': ['shared', 'client', 'shared/compat'],
  'server/compat': ['shared', 'server', 'shared/compat'],
  'shared/exports': ['shared'],
  'client/exports': ['shared', 'shared/exports'],
  'server/exports': ['shared', 'shared/exports'],
  'shared/lib': ['shared'],
  'server/mysql': ['shared']
};

export const entries = Object.keys(referenced) as Entry[];

/** Whether declarations of `other` are in scope in the files of `entry`. */
export const sees = (entry: Entry, other: Entry) =>
  entry === other || referenced[entry].includes(other);

/** The entry closest to `users` that all of them see. */
export function commonEntry(users: Iterable<Entry>): Entry {
  const list = [...users];
  const common = entries.filter((entry) => list.every((user) => sees(user, entry)));
  return common.reduce((closest, entry) =>
    referenced[entry].length > referenced[closest].length ? entry : closest
  );
}

/** The entry for what only one side has of something in `entry`. */
export function sideEntry(entry: Entry, side: Side): Entry {
  if (side === 'shared') return entry;
  if (entry === 'shared') return side;
  return entry === 'shared/compat' || entry === 'shared/exports'
    ? (entry.replace('shared', side) as Entry)
    : entry;
}

/** The entry that holds what `origin` in the `api` index gives to `side`. */
export function entryOf(origin: string, side: Side): Entry {
  switch (origin) {
    case 'engine':
      return side;
    case 'native':
    case 'compat':
      return `${side}/compat`;
    case 'export':
      return `${side}/exports`;
    case 'lib':
      return 'shared/lib';
    case 'mysql':
      return 'server/mysql';
    default:
      throw new Error(`Unknown origin "${origin}" in the api index of sdk.json`);
  }
}
