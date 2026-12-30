// The tables that scripts reach by name, such as `lib` and `Compat.glm`, as a tree of the dotted
// names in the `api` index of sdk.json.

import type { Definition } from './definitions.mts';
import { typeOfPointer } from './definitions.mts';
import type { Entry } from './entries.mts';
import { commonEntry, sees } from './entries.mts';
import type { Exception } from './exceptions.mts';
import type { Sdk, Side, Type, TypeExpr } from './sdk.mts';
import { resolvePointer } from './sdk.mts';

/** One place where the index lists a name. */
export interface Listing {
  entry: Entry;
  side: Side;
  definition: Definition;
  pointer: string;
  aliasOf?: string;
}

export interface Node {
  path: string;
  name: string;
  listings: Listing[];
  children: Map<string, Node>;
}

/** How a name with members is typed. */
export interface Table {
  node: Node;
  /** The entry that declares it; other entries add members of their own. */
  entry: Entry;
  /** The table that this one is another name of. */
  sameAs?: Node;
  /** What sdk.json says it is. */
  type?: TypeExpr;
  /** The entry of `types` whose interface takes the members, when that is only this table's. */
  own?: Type;
  /** The interface made for the members, when no entry of `types` can take them. */
  interfaceName?: string;
  /** Whether a handwritten file declares that interface, so the members merge into it. */
  isHandwritten?: true;
}

export class Tree {
  readonly roots = new Map<string, Node>();

  add(path: string, listing: Listing): void {
    let siblings = this.roots;
    let node: Node | undefined;
    let walked = '';
    for (const name of path.split('.')) {
      walked = walked ? `${walked}.${name}` : name;
      node = siblings.get(name);
      if (!node) {
        node = { path: walked, name, listings: [], children: new Map() };
        siblings.set(name, node);
      }
      siblings = node.children;
    }
    node!.listings.push(listing);
  }

  find(path: string): Node | undefined {
    let siblings = this.roots;
    let node: Node | undefined;
    for (const name of path.split('.')) {
      node = siblings.get(name);
      if (!node) return undefined;
      siblings = node.children;
    }
    return node;
  }

  /** Whether `path` has a declaration that the files of `entry` see. */
  isVisible(path: string, entry: Entry): boolean {
    const node = this.find(path);
    return node !== undefined && entriesOf(node).some((other) => sees(entry, other));
  }
}

/** The entries that list a name or one of its members. */
export function entriesOf(node: Node): Entry[] {
  return [
    ...node.listings.map((listing) => listing.entry),
    ...[...node.children.values()].flatMap(entriesOf)
  ];
}

/** Whether every member of `node` is a second name for the same member of `other`. */
function isSameTable(node: Node, other: Node): boolean {
  if (node === other || node.children.size !== other.children.size) return false;
  return [...node.children.values()].every((child) => {
    const twin = other.children.get(child.name);
    if (!twin || child.listings.length !== twin.listings.length) return false;
    if (child.children.size > 0 && !isSameTable(child, twin)) return false;
    return child.listings.every((listing) =>
      twin.listings.some(
        (original) =>
          listing.aliasOf !== undefined &&
          [twin.path, original.aliasOf].includes(listing.aliasOf) &&
          sees(listing.entry, original.entry)
      )
    );
  });
}

function findSameTable(tree: Tree, node: Node): Node | undefined {
  if (node.listings.length > 0) return undefined;
  const parents = new Set<string>();
  const collect = (from: Node, depth: number) => {
    for (const child of from.children.values()) {
      for (const { aliasOf } of child.listings) {
        const parent = aliasOf?.split('.').slice(0, -depth).join('.');
        if (parent) parents.add(parent);
      }
      collect(child, depth + 1);
    }
  };
  collect(node, 1);
  return [...parents]
    .map((path) => tree.find(path))
    .find((other) => other !== undefined && isSameTable(node, other));
}

/** Whether every listing of the name points to the member of that type that has the same name. */
export function isMemberOf(sdk: Sdk, { name, listings }: Node, typeName: string): boolean {
  return (
    listings.length > 0 &&
    listings.every(({ pointer }) => {
      // An alias points to the member that it is another name of.
      const member = resolvePointer(sdk, pointer) as { name?: string } | undefined;
      return typeOfPointer(sdk, pointer) === typeName && member?.name === name;
    })
  );
}

const pascalCase = (path: string) =>
  path
    .split('.')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');

/** Decides the type of every name in the tree that has members. */
export function resolveTables(
  sdk: Sdk,
  tree: Tree,
  typeName: (name: string) => string,
  takenNames: Iterable<string>,
  exceptions: Exception[]
) {
  const types = new Map(sdk.types.map((type) => [type.name, type]));
  const tables = new Map<Node, Table>();
  const usedNames = new Set([...takenNames, ...sdk.types.map((type) => typeName(type.name))]);
  const ownedTypes = new Set<string>();

  const visit = (node: Node) => {
    if (node.children.size === 0) return;
    tables.set(node, resolve(node));
    for (const child of node.children.values()) visit(child);
  };

  const resolve = (node: Node): Table => {
    const table: Table = { node, entry: commonEntry(entriesOf(node)) };
    const exception = exceptions.find(({ name }) => name === node.path);
    if (exception) {
      const { interfaceName, file } = exception;
      if (interfaceName === undefined) {
        throw new Error(
          `${node.path} is declared by hand in ${file}, but sdk.json gives it members. Name the interface that takes them in scripts/generate/exceptions.mts.`
        );
      }
      return { ...table, interfaceName, isHandwritten: true };
    }
    table.sameAs = findSameTable(tree, node);
    if (table.sameAs) return table;

    const children = [...node.children.values()];
    const owners = (child: Node) =>
      child.listings
        .map((listing) => typeOfPointer(sdk, listing.pointer))
        // A second name of a member of another table says nothing about this one.
        .filter((type) => type !== undefined && isMemberOf(sdk, child, type));
    const value = node.listings.find((listing) => listing.definition.kind === 'value');
    if (value?.definition.kind === 'value') table.type = value.definition.type;
    else if (node.listings.length === 0) {
      const name = children.flatMap(owners)[0];
      if (name !== undefined) table.type = { kind: 'ref', name };
    }

    const type = table.type?.kind === 'ref' ? types.get(table.type.name) : undefined;
    if (type && children.every((child) => isMemberOf(sdk, child, type.name))) return table;

    const isExtendable =
      type !== undefined &&
      (type.kind === 'interface' || type.kind === 'table') &&
      !type.typeParameters?.length &&
      !type.variants;
    if (isExtendable && !ownedTypes.has(type.name)) {
      ownedTypes.add(type.name);
      table.own = type;
      return table;
    }
    const name = `Americasm${pascalCase(node.path)}`;
    table.interfaceName = usedNames.has(name) ? `${name}Table` : name;
    usedNames.add(table.interfaceName);
    return table;
  };

  for (const root of tree.roots.values()) visit(root);
  return tables;
}
