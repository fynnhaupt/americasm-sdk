// Collects the declarations of every entry from sdk.json, and prints them as files.

import type { Definition, FunctionDefinition } from './definitions.mts';
import {
  defineEngineFunction,
  defineField,
  defineMethod,
  defineNative,
  isInternal,
  resolveDefinition
} from './definitions.mts';
import { describeDeprecation, describeFunction, docComment, sentences } from './docs.mts';
import type { Entry } from './entries.mts';
import { commonEntry, entries, entryOf, sideEntry } from './entries.mts';
import type { Exception, TypeException } from './exceptions.mts';
import { checkExceptions } from './check-exceptions.mts';
import type {
  Export,
  Field,
  Notes,
  Operator,
  Parameter,
  Result,
  ScriptSide,
  Sdk,
  Side,
  Signature,
  Type,
  TypeExpr
} from './sdk.mts';
import { sides } from './sdk.mts';
import type { Listing, Node, Table } from './tables.mts';
import { isMemberOf, resolveTables, Tree } from './tables.mts';
import type { Names } from './typescript.mts';
import {
  forEachExpression,
  literal,
  parameterNames,
  printOptional,
  printSignature,
  printType,
  printTypeParameters,
  printWithoutNil,
  propertyName,
  withTypeParameters
} from './typescript.mts';

export interface Handwritten {
  exceptions: Exception[];
  typeExceptions: TypeException[];
  /** The interfaces and type aliases that the handwritten files declare, by name, with the file. */
  typeNames?: Map<string, string>;
}

/** TypeScriptToLua's type for the method that stands for an operator, or null without one. */
const operatorMethods: Record<string, string | null> = {
  __add: 'LuaAdditionMethod',
  __sub: 'LuaSubtractionMethod',
  __mul: 'LuaMultiplicationMethod',
  __div: 'LuaDivisionMethod',
  __mod: 'LuaModuloMethod',
  __pow: 'LuaPowerMethod',
  __idiv: 'LuaFloorDivisionMethod',
  __band: 'LuaBitwiseAndMethod',
  __bor: 'LuaBitwiseOrMethod',
  __bxor: 'LuaBitwiseExclusiveOrMethod',
  __shl: 'LuaBitwiseLeftShiftMethod',
  __shr: 'LuaBitwiseRightShiftMethod',
  __lt: 'LuaLessThanMethod',
  __unm: 'LuaNegationMethod',
  __bnot: 'LuaBitwiseNotMethod',
  __len: 'LuaLengthMethod',
  // TypeScript has its own way to write these.
  __eq: null,
  __le: null,
  __concat: null,
  __tostring: null,
  __index: null,
  __newindex: null,
  __call: null,
  __close: null
};

/** The field that a type names each operator by, as `a.add(b)` for `a + b`. */
const operatorFields: Record<string, string> = {
  __add: 'add',
  __sub: 'subtract',
  __mul: 'multiply',
  __div: 'divide',
  __mod: 'modulo',
  __pow: 'power',
  __idiv: 'floorDivide',
  __band: 'bitwiseAnd',
  __bor: 'bitwiseOr',
  __bxor: 'bitwiseExclusiveOr',
  __shl: 'bitwiseLeftShift',
  __shr: 'bitwiseRightShift',
  __lt: 'lessThan',
  __unm: 'negate',
  __bnot: 'bitwiseNot',
  __len: 'length'
};

const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
const byName = (a: { name: string }, b: { name: string }) => compare(a.name, b.name);
const byPath = (a: Node, b: Node) => compare(a.path, b.path);

/** `Americasm` plus the name in sdk.json; what is built into Lua keeps its name. */
function typescriptName(type: Pick<Type, 'name' | 'kind'>): string {
  const hasPrefix = type.kind === 'builtin' || type.name.startsWith('Americasm');
  return hasPrefix ? type.name : `Americasm${type.name}`;
}

/** Whether a member exists on fewer sides than what it belongs to. */
function onlySide(member: ScriptSide[] | undefined, owner: ScriptSide[] | undefined) {
  if (member?.length !== 1 || owner?.length === 1) return undefined;
  return member[0];
}

const noteSide = (side: Side | undefined) =>
  side === undefined || side === 'shared'
    ? undefined
    : `${side === 'client' ? 'Client' : 'Server'} only.`;

const emptyInterface =
  '// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- each side adds its members\n';

const typeKinds = new Set(['table', 'interface', 'builtin', 'alias', 'enum']);

/** A part of an interface that one entry declares. */
interface InterfacePart {
  comment: string;
  typeParameters: string;
  base: string[];
  members: string[];
}

/** The declarations of one entry, by the file they belong in. */
interface Sections {
  types: string[];
  events: string[];
  globals: string[];
}

export class Collector {
  private readonly tree = new Tree();
  /** The members that a resource adds to a library of Lua, whose namespace `core/` declares. */
  private readonly libraryTree = new Tree();
  private readonly types: Map<string, Type>;
  private readonly tables: Map<Node, Table>;
  /** The tables whose members go into an interface of `types`, by the name of that type. */
  private readonly ownTables: Map<string, Table>;
  private readonly homes: Map<string, Entry>;
  private readonly sections = new Map<Entry, Sections>();
  private readonly sdk: Sdk;
  private readonly handwritten: Handwritten;

  constructor(sdk: Sdk, handwritten: Handwritten) {
    this.sdk = sdk;
    this.handwritten = handwritten;
    this.types = new Map(sdk.types.map((type) => [type.name, type]));
    checkExceptions(sdk, handwritten);
    this.checkTypeNames();
    this.collectListings();
    this.tables = resolveTables(
      sdk,
      this.tree,
      (name) => typescriptName(this.types.get(name)!),
      handwritten.typeNames?.keys() ?? [],
      handwritten.exceptions
    );
    this.ownTables = new Map(
      [...this.tables.values()].flatMap((table) => (table.own ? [[table.own.name, table]] : []))
    );
    this.homes = this.findHomes();
    for (const entry of entries) this.sections.set(entry, { types: [], events: [], globals: [] });
    this.printTypes();
    this.printGlobals();
    this.printLibraries();
    this.printEvents();
    this.printExports();
  }

  /** The printed declarations of an entry. */
  get(entry: Entry): Sections {
    return this.sections.get(entry)!;
  }

  private checkTypeNames() {
    const names = new Map<string, string>();
    const { typeNames, typeExceptions } = this.handwritten;
    for (const type of this.sdk.types) {
      if (!typeKinds.has(type.kind)) {
        throw new Error(`The type ${type.name} has the unknown kind "${type.kind}"`);
      }
      const name = typescriptName(type);
      const file = typeNames?.get(name);
      if (file !== undefined && !typeExceptions.some((exception) => exception.name === type.name)) {
        throw new Error(`The type ${type.name} is named ${name}, which ${file} declares by hand`);
      }
      if (names.has(name)) {
        throw new Error(`The types ${names.get(name)} and ${type.name} are both named ${name}`);
      }
      names.set(name, type.name);
    }
  }

  // Listings

  private collectListings() {
    const { sdk, tree } = this;
    const libraries = new Set(sdk.luaRuntime.libraries.map(({ library }) => library));
    const listed = new Set<string>();

    for (const side of sides) {
      for (const entry of sdk.api[side]) {
        listed.add(entry.definition);
        const isOfLibrary = libraries.has(entry.name.split('.')[0]);
        // The standard library is written by hand; `checkCore` compares its names.
        const isCore = entry.origin === 'lua' || (entry.origin === 'engine' && isOfLibrary);
        if (isCore || entry.origin === 'export' || isInternal(sdk, entry)) continue;
        (isOfLibrary ? this.libraryTree : tree).add(entry.name, {
          entry: entryOf(entry.origin, side),
          side,
          definition: resolveDefinition(sdk, entry),
          pointer: entry.definition,
          aliasOf: entry.aliasOf
        });
      }
    }

    // The index lists one definition per name and side. Where the engine has a function with the
    // name of a native, it leaves one of the two out, but both signatures are declared.
    sdk.functions.forEach((definition, index) => {
      const pointer = `/functions/${index}`;
      if (listed.has(pointer) || !definition.runtimes.includes('lua')) return;
      tree.add(definition.name, {
        entry: definition.side,
        side: definition.side,
        definition: defineEngineFunction(definition),
        pointer
      });
    });
    (sdk.natives ?? []).forEach((native, index) => {
      const pointer = `/natives/${index}`;
      if (listed.has(pointer) || !native.shadowedByFunction) return;
      tree.add(native.name, {
        entry: 'client/compat',
        side: 'client',
        definition: defineNative(native),
        pointer
      });
    });
  }

  private isHandwritten(path: string) {
    return this.handwritten.exceptions.some((exception) => exception.name === path);
  }

  // Which entry declares a type

  /** Finds the entry closest to everything that uses a type, for each type that scripts meet. */
  private findHomes(): Map<string, Entry> {
    const users = new Map<string, Set<Entry>>();

    const useType = (name: string, entry: Entry) => {
      const type = this.types.get(name);
      if (!type) return;
      const known = users.get(name) ?? new Set();
      if (known.has(entry)) return;
      users.set(name, known.add(entry));
      forEachTypeOf(type, this.isReplacedIn(name), (expression) => use(expression, entry));
    };
    const use = (expression: TypeExpr | undefined, entry: Entry) => {
      if (expression) forEachReference(expression, (name) => useType(name, entry));
    };
    const useSignature = (signature: Signature, entry: Entry) => {
      for (const { typeExpr } of [...signature.params, ...signature.returnValues]) {
        use(typeExpr, entry);
      }
      for (const { constraint, default: fallback } of signature.typeParameters ?? []) {
        use(constraint?.typeExpr, entry);
        use(fallback?.typeExpr, entry);
      }
    };
    const useNode = (node: Node) => {
      const table = this.tables.get(node);
      use(table?.type, table?.entry ?? 'shared');
      for (const { definition, entry } of node.listings) {
        if (definition.kind === 'value') use(definition.type, entry);
        else definition.signatures.forEach((signature) => useSignature(signature, entry));
      }
      node.children.forEach(useNode);
    };

    this.tree.roots.forEach(useNode);
    this.libraryTree.roots.forEach(useNode);
    for (const { entry, type } of this.handwritten.exceptions) use(type, entry);
    for (const event of this.sdk.events) {
      useSignature({ params: event.params, returnValues: [] }, event.side);
    }
    for (const { side, exports } of this.exportsBySide()) {
      for (const definition of exports) {
        useSignature(exportSignature(definition), sideEntry('shared/exports', side));
      }
    }
    for (const { functions } of this.sdk.importExports) {
      functions.forEach((signature) => useSignature(signature, 'server/mysql'));
    }

    // Types that nothing refers to yet, unless they belong to JavaScript.
    const foreign = this.foreignTypes();
    for (const type of this.sdk.types) {
      if (users.has(type.name) || foreign.has(type.name)) continue;
      const [side, ...others] = type.sides ?? [];
      useType(type.name, side && others.length === 0 ? side : 'shared');
    }
    return new Map([...users].map(([name, entries]) => [name, commonEntry(entries)]));
  }

  /** Which members of a type are printed from the index instead. */
  private isReplacedIn(typeName: string) {
    const children = this.ownTables.get(typeName)?.node.children;
    return (member: string) => children?.has(member) ?? false;
  }

  /** The types that only scripts and pages in JavaScript meet. */
  private foreignTypes(): Set<string> {
    const found = new Set<string>();
    const visit = (name: string) => {
      const type = this.types.get(name);
      if (!type || found.has(name)) return;
      found.add(name);
      forEachTypeOf(
        type,
        () => false,
        (expression) => forEachReference(expression, visit)
      );
    };
    for (const { runtime, returnValues, params = [] } of this.sdk.scriptGlobals.flatMap(
      ({ forms }) => forms
    )) {
      if (runtime === 'lua') continue;
      for (const { typeExpr } of [...returnValues, ...params]) forEachReference(typeExpr, visit);
    }
    return found;
  }

  // Names

  private isVisible(path: string, entry: Entry): boolean {
    return this.tree.isVisible(path, entry) || this.libraryTree.isVisible(path, entry);
  }

  private names(entry: Entry): Names {
    return {
      type: (name) => {
        const type = this.types.get(name);
        if (!type) throw new Error(`sdk.json refers to the type "${name}", which it doesn't have`);
        return typescriptName(type);
      },
      typeOf: (name) => {
        if (this.isVisible(name, entry) || this.isHandwritten(name)) return `typeof ${name}`;
        const listing = (this.tree.find(name) ?? this.libraryTree.find(name))?.listings[0];
        if (!listing)
          throw new Error(`sdk.json refers to the function "${name}", which it doesn't have`);
        return this.printDefinitionType(listing.definition, entry);
      },
      isParameter: () => false
    };
  }

  private printDefinitionType(definition: Definition, entry: Entry): string {
    const names = this.names(entry);
    if (definition.kind === 'value') return printType(definition.type, 'out', names);
    const { signatures } = definition;
    if (signatures.length === 1) return printSignature(shape(signatures[0]), ' => ', names);
    return `{ ${signatures.map((one) => `${printSignature(shape(one), ': ', names)};`).join(' ')} }`;
  }

  // Types

  private printTypes() {
    const parts = new Map<string, Map<Entry, InterfacePart>>();
    const handwritten = new Set(this.handwritten.typeExceptions.map(({ name }) => name));

    for (const [name, home] of this.homes) {
      const type = this.types.get(name)!;
      if (handwritten.has(name)) continue;
      if (type.kind === 'alias' || type.kind === 'enum' || type.variants) {
        this.get(home).types.push(describe(`The type ${name}`, () => this.printAlias(type, home)));
      } else {
        const table = this.ownTables.get(name);
        const printed = describe(`The type ${name}`, () =>
          this.printInterface(type, home, this.isReplacedIn(name)));
        if (table) this.addMembers(printed, table);
        parts.set(typescriptName(type), printed);
      }
    }
    for (const table of this.tables.values()) {
      if (table.interfaceName === undefined) continue;
      const printed = this.printTable(table);
      if (table.isHandwritten && printed.get(table.entry)?.members.length === 0) {
        printed.delete(table.entry);
      }
      parts.set(table.interfaceName, printed);
    }
    for (const [name, byEntry] of parts) {
      for (const [entry, { comment, typeParameters, base, members }] of byEntry) {
        const heritage = base.length > 0 ? ` extends ${base.join(', ')}` : '';
        const isFilledElsewhere = members.length === 0 && base.length === 0;
        this.get(entry).types.push(
          `${comment}${isFilledElsewhere ? emptyInterface : ''}interface ${name}${typeParameters}${heritage} {\n${members.join('')}}\n`
        );
      }
    }
    for (const entry of entries) {
      this.get(entry).types.sort((a, b) => compare(declaredName(a), declaredName(b)));
    }
  }

  private printAlias(type: Type, entry: Entry): string {
    const names = withTypeParameters(this.names(entry), type.typeParameters);
    const comment = docComment([type.description]);
    const head = `type ${typescriptName(type)}${printTypeParameters(type.typeParameters, names)}`;
    if (type.kind === 'enum') {
      const values = (type.values ?? []).map(({ value }) => literal(value));
      return `${comment}${head} = ${values.join(' | ')};\n`;
    }
    if (type.aliasExpr) {
      return `${comment}${head} = ${printType(type.aliasExpr, 'both', names)};\n`;
    }
    const variants = type.variants!;
    const described = new Set(variants.flatMap(({ fields }) => fields.map(({ name }) => name)));
    const common = (type.fields ?? []).filter(
      ({ name }) => name !== type.variantKey && !described.has(name)
    );
    const isKeyOptional = type.fields?.find(({ name }) => name === type.variantKey)?.optional;
    const keyName = `${propertyName(type.variantKey!)}${isKeyOptional ? '?' : ''}`;
    const members = variants.map(({ value, description, fields }) => {
      const key = `${docComment([description], 6)}${keyName}: ${literal(value)};\n`;
      const others = [...common, ...fields]
        .filter(({ name }) => name !== type.variantKey)
        .map((field) => this.printField(field, type, names, entry));
      return `{\n${key}${others.join('')}}`;
    });
    return `${comment}${head} = ${members.join(' | ')};\n`;
  }

  private printField(field: Field, owner: Type, names: Names, entry: Entry): string {
    const operator = owner.operators?.find(
      ({ metamethod }) => operatorFields[metamethod] === field.name
    );
    const { description, type, isOptional, isReadonly } = defineField(field);
    const side = entry === 'shared/lib' ? onlySide(field.sides, owner.sides) : undefined;
    const printed = operator
      ? this.printOperator(operator, names)
      : isOptional
        ? printWithoutNil(type, 'both', names)
        : printType(type, 'both', names);
    return `${docComment([sentences(noteSide(side), description)], 2)}${
      isReadonly ? 'readonly ' : ''
    }${propertyName(field.name)}${isOptional ? '?' : ''}: ${printed};\n`;
  }

  private printOperator({ metamethod, params, returnValues }: Operator, names: Names): string {
    const types = [
      ...params.map(({ typeExpr }) => printType(typeExpr, 'in', names)),
      ...returnValues.map(({ typeExpr }) => printType(typeExpr, 'out', names))
    ];
    return `${operatorMethods[metamethod]}<${types.join(', ')}>`;
  }

  /** Prints an interface, in one part for each entry that adds members to it. */
  private printInterface(
    type: Type,
    home: Entry,
    isReplaced: (member: string) => boolean
  ): Map<Entry, InterfacePart> {
    for (const { metamethod } of type.operators ?? []) {
      if (!(metamethod in operatorMethods)) {
        throw new Error(`The type ${type.name} has the unknown operator "${metamethod}"`);
      }
    }
    const parts = new Map<Entry, InterfacePart>();
    const isPublic = ({ visibility = 'public' }: { visibility?: string }) =>
      visibility === 'public';
    const partFor = (sides: ScriptSide[] | undefined) => {
      const side = onlySide(sides, type.sides);
      const entry = side ? sideEntry(home, side) : home;
      return { entry, part: this.partOf(parts, entry, type) };
    };
    const homePart = this.partOf(parts, home, type);
    const homeNames = withTypeParameters(this.names(home), type.typeParameters);
    homePart.comment = docComment([type.description]);
    homePart.base = (type.extendsExpr ?? []).map((base) => printType(base, 'both', homeNames));

    for (const field of (type.fields ?? []).filter(isPublic)) {
      if (isReplaced(field.name)) continue;
      const { entry, part } = partFor(field.sides);
      const names = withTypeParameters(this.names(entry), type.typeParameters);
      part.members.push(this.printField(field, type, names, entry));
    }
    for (const method of (type.methods ?? []).filter(isPublic)) {
      if (isReplaced(method.name)) continue;
      const { entry, part } = partFor(method.sides);
      const names = withTypeParameters(this.names(entry), type.typeParameters);
      const side = entry === 'shared/lib' ? onlySide(method.sides, type.sides) : undefined;
      part.members.push(printMethod(method.name, defineMethod(method), names, noteSide(side)));
    }
    for (const signature of type.callSignatures ?? []) {
      homePart.members.push(
        `${functionComment(signature.description, signature, 2)}${printSignature(shape(signature), ': ', homeNames)};\n`
      );
    }
    for (const index of type.indexSignatures ?? []) {
      const key = { string: 'string', number: 'number', integer: 'number' }[index.keyType];
      if (!key) {
        throw new Error(
          `The type ${type.name} has an index of the unknown type "${index.keyType}"`
        );
      }
      homePart.members.push(
        `${docComment([index.description], 2)}${index.readonly ? 'readonly ' : ''}[${
          index.keyName
        }: ${key}]: ${printType(index.typeExpr, 'both', homeNames)};\n`
      );
    }
    const isEmpty = !type.fields?.length && !type.methods?.length;
    if (isEmpty && !type.callSignatures?.length && !type.indexSignatures?.length) {
      // An empty interface would take any value.
      homePart.members.push(
        `${docComment(['Not there at runtime: it keeps other values from passing as this one.'], 2)}readonly __${
          type.name[0].toLowerCase() + type.name.slice(1)
        }: unique symbol;\n`
      );
    }
    return new Map(
      [...parts].filter(([entry, { members }]) => entry === home || members.length > 0)
    );
  }

  private partOf(parts: Map<Entry, InterfacePart>, entry: Entry, type?: Type): InterfacePart {
    let part = parts.get(entry);
    if (!part) {
      const typeParameters = type
        ? printTypeParameters(
            type.typeParameters,
            withTypeParameters(this.names(entry), type.typeParameters)
          )
        : '';
      part = { comment: '', typeParameters, base: [], members: [] };
      parts.set(entry, part);
    }
    return part;
  }

  // Tables

  private printTable(table: Table): Map<Entry, InterfacePart> {
    const parts = new Map<Entry, InterfacePart>();
    const { node, entry, type } = table;
    const part = this.partOf(parts, entry);
    part.comment = docComment([`The members of \`${node.path}\`.`]);
    if (type) part.base = [printType(type, 'both', this.names(entry))];
    for (const listing of node.listings) {
      const { definition } = listing;
      if (definition.kind !== 'function') continue;
      const names = this.names(listing.entry);
      definition.signatures.forEach((signature, index) => {
        this.partOf(parts, listing.entry).members.push(
          `${overloadComment(definition, index, undefined, 2)}${printSignature(shape(signature), ': ', names)};\n`
        );
      });
    }
    this.addMembers(parts, table);
    return parts;
  }

  private addMembers(parts: Map<Entry, InterfacePart>, { node, type, interfaceName }: Table) {
    // An interface made for the members extends the type, which brings its own.
    const base = interfaceName !== undefined && type?.kind === 'ref' ? type.name : undefined;
    for (const child of [...node.children.values()].sort(byName)) {
      const table = this.tables.get(child);
      if (table) {
        this.partOf(parts, table.entry).members.push(
          `${this.commentOfTable(table, 2)}readonly ${propertyName(child.name)}: ${this.printTableType(table)};\n`
        );
        continue;
      }
      if (base !== undefined && isMemberOf(this.sdk, child, base)) continue;
      for (const listing of child.listings) {
        this.partOf(parts, listing.entry).members.push(
          describe(child.path, () => this.printMember(child, listing))
        );
      }
    }
  }

  private commentOfTable({ node, sameAs }: Table, indent: number): string {
    if (sameAs) return docComment([`The same as \`${sameAs.path}\`.`], indent);
    const [listing] = node.listings;
    if (!listing) {
      const imported = this.sdk.imports.find(({ global }) => global === node.path);
      return docComment([imported?.summary], indent);
    }
    const note = listing.entry === 'shared/lib' ? noteSide(listing.side) : undefined;
    return docComment([sentences(note, listing.definition.description)], indent);
  }

  private printTableType(table: Table): string {
    if (table.sameAs) return this.printTableType(this.tables.get(table.sameAs)!);
    return table.interfaceName ?? printType(table.type!, 'out', this.names(table.entry));
  }

  private printMember({ name }: Node, listing: Listing): string {
    const { definition, entry, side, aliasOf } = listing;
    const names = this.names(entry);
    const note = entry === 'shared/lib' ? noteSide(side) : undefined;
    if (aliasOf !== undefined && this.isVisible(aliasOf, entry)) {
      const comment = docComment([sentences(note, `The same as \`${aliasOf}\`.`)], 2);
      return `${comment}${propertyName(name)}: typeof ${aliasOf};\n`;
    }
    if (definition.kind === 'function') return printMethod(name, definition, names, note);
    return `${docComment([sentences(note, definition.description)], 2)}${
      definition.isReadonly ? 'readonly ' : ''
    }${propertyName(name)}: ${printValue(definition, names)};\n`;
  }

  // Globals

  private printGlobals() {
    for (const root of [...this.tree.roots.values()].sort(byPath)) {
      if (this.isHandwritten(root.path)) continue;
      const table = this.tables.get(root);
      if (table) {
        this.get(table.entry).globals.push(
          `${this.commentOfTable(table, 0)}declare const ${root.name}: ${this.printTableType(table)};\n`
        );
        continue;
      }
      for (const listing of root.listings) {
        this.get(listing.entry).globals.push(
          describe(root.path, () => this.printGlobal(root.name, listing))
        );
      }
    }
  }

  private printGlobal(name: string, { definition, entry, side }: Listing): string {
    const names = this.names(entry);
    const note = entry === 'shared/lib' ? noteSide(side) : undefined;
    if (definition.kind === 'value') {
      const comment = docComment([sentences(note, definition.description)]);
      return `${comment}declare const ${name}: ${printValue(definition, names)};\n`;
    }
    const { signatures } = definition;
    return signatures
      .map(
        (signature, index) =>
          `${overloadComment(definition, index, note)}declare function ${name}${printSignature(shape(signature), ': ', names)};\n`
      )
      .join('');
  }

  /** What a resource adds to the libraries of Lua, merged into the namespaces of `core/`. */
  private printLibraries() {
    for (const root of [...this.libraryTree.roots.values()].sort(byPath)) {
      const byEntry = new Map<Entry, string[]>();
      for (const child of [...root.children.values()].sort(byName)) {
        if (child.children.size > 0) {
          throw new Error(`${child.path} has members, which the generator can't add to a library`);
        }
        for (const listing of child.listings) {
          const printed = describe(child.path, () => this.printGlobal(child.name, listing));
          const members = byEntry.get(listing.entry) ?? [];
          byEntry.set(listing.entry, [...members, printed.replaceAll(/^declare /gm, '')]);
        }
      }
      for (const [entry, members] of byEntry) {
        this.get(entry).globals.push(`declare namespace ${root.name} {\n${members.join('\n')}}\n`);
      }
    }
  }

  // Events

  private printEvents() {
    for (const side of sides) {
      const events = this.sdk.events.filter((event) => event.side === side).sort(byName);
      if (events.length === 0) continue;
      const names = this.names(side);
      const members = events.map((event) => {
        const signature = { params: event.params, returnValues: [] };
        const handler = describe(`The event ${event.name}`, () =>
          // A handler is what a script passes in, so its arguments are what the script gets.
          printSignature(shape(signature), ' => ', names, 'in'));
        const comment = docComment(
          [
            sentences(
              event.description,
              event.cancellable && '`CancelEvent` cancels it.',
              event.maturityNote
            ),
            ...describeParameters(event.params),
            describeDeprecation(event)
          ],
          2
        );
        return `${comment}${propertyName(event.name)}: ${handler};\n`;
      });
      const name = { shared: 'Shared', client: 'Client', server: 'Server' }[side];
      this.get(side).events.push(`interface Americasm${name}Events {\n${members.join('')}}\n`);
    }
  }

  // Exports

  /** The exports of each resource: the ones that both sides share, and each side's own. */
  private exportsBySide() {
    return this.sdk.resourceExports.flatMap((resource) => {
      const isListed = (name: string) => resource.shared.some((one) => one.name === name);
      const twins = resource.server.filter((one) =>
        resource.client.some(
          (other) => other.name === one.name && signatureKey(other) === signatureKey(one)
        )
      );
      const isShared = (name: string) => isListed(name) || twins.some((twin) => twin.name === name);
      const shared = [...resource.shared, ...twins.filter(({ name }) => !isListed(name))];
      return sides.map((side) => ({
        resource,
        side,
        exports: side === 'shared' ? shared : resource[side].filter(({ name }) => !isShared(name))
      }));
    });
  }

  private printExports() {
    for (const side of sides) {
      const entry = sideEntry('shared/exports', side);
      const names = this.names(entry);
      const resources = this.exportsBySide()
        .filter((resource) => resource.side === side && resource.exports.length > 0)
        .sort((a, b) => compare(a.resource.resource, b.resource.resource))
        .map(({ resource, exports }) => {
          const members = [...exports]
            .sort(byName)
            .map((definition) =>
              describe(`The export ${resource.resource}:${definition.name}`, () =>
                printExport(definition, exportSignature(definition), names))
            );
          return `${docComment([resource.description], 2)}${propertyName(resource.resource)}: {\n${members.join('')}};\n`;
        });
      if (resources.length === 0) continue;
      const name = { shared: 'Shared', client: 'Client', server: 'Server' }[side];
      this.get(entry).globals.push(`interface Americasm${name}Exports {\n${resources.join('')}}\n`);
    }

    const names = this.names('server/mysql');
    const imported = [...this.sdk.importExports].sort(byName).map((resource) => {
      const members = [...resource.functions]
        .sort(byName)
        .map((definition) => printExport(definition, definition, names));
      return `${docComment([sentences(resource.summary, resource.notes[0])], 2)}${propertyName(resource.name)}: {\n${members.join('')}};\n`;
    });
    if (imported.length > 0) {
      this.get('server/mysql').globals.push(
        `interface AmericasmServerExports {\n${imported.join('')}}\n`
      );
    }
  }
}

/** Calls `visit` for the type of everything that a type has. */
function forEachTypeOf(
  type: Type,
  isReplaced: (member: string) => boolean,
  visit: (expression: TypeExpr) => void
) {
  const visitSignature = ({ params, returnValues, typeParameters = [] }: Signature) => {
    for (const { typeExpr } of [...params, ...returnValues]) visit(typeExpr);
    visitParameters(typeParameters);
  };
  const visitParameters = (parameters: Type['typeParameters'] = []) => {
    for (const { constraint, default: fallback } of parameters) {
      if (constraint) visit(constraint.typeExpr);
      if (fallback) visit(fallback.typeExpr);
    }
  };
  for (const field of [
    ...(type.fields ?? []),
    ...(type.variants ?? []).flatMap((variant) => variant.fields)
  ]) {
    if (!isReplaced(field.name)) visit(field.typeExpr);
  }
  for (const method of type.methods ?? []) {
    if (!isReplaced(method.name)) method.overloads.forEach(visitSignature);
  }
  (type.callSignatures ?? []).forEach(visitSignature);
  for (const { typeExpr } of type.indexSignatures ?? []) visit(typeExpr);
  for (const base of type.extendsExpr ?? []) visit(base);
  if (type.aliasExpr) visit(type.aliasExpr);
  visitParameters(type.typeParameters);
}

/** Runs `print`, and says in an error what it was about. */
function describe<Result>(subject: string, print: () => Result): Result {
  try {
    return print();
  } catch (error) {
    throw new Error(`${subject}: ${(error as Error).message}`, { cause: error });
  }
}

/** The name in the first line of a printed declaration that isn't part of its comment. */
function declaredName(declaration: string): string {
  return /^(?:interface|type) (\w+)/m.exec(declaration)?.[1] ?? '';
}

function forEachReference(expression: TypeExpr, visit: (name: string) => void): void {
  forEachExpression(expression, (type) => {
    if (type.kind === 'ref') visit(type.name);
  });
}

const shape = (signature: Signature) => ({
  params: signature.params,
  returnValues: signature.returnValues,
  typeParameters: signature.typeParameters,
  self: signature.self
});

const describeParameters = (params: Parameter[]) =>
  describeFunction(undefined, { params, returnValues: [] }, parameterNames(params));

const functionComment = (description: string | undefined, signature: Signature, indent: number) =>
  docComment(describeFunction(description, signature, parameterNames(signature.params)), indent);

/** The comment of one way to call a function; what holds for all of them stands at the first. */
function overloadComment(
  { signatures, description, notes }: FunctionDefinition,
  index: number,
  note?: string,
  indent = 0
): string {
  const signature = signatures[index];
  const own = signature.description === description ? undefined : signature.description;
  return functionComment(
    sentences(note, index === 0 && description, own),
    index === 0 ? { ...notes, ...signature } : signature,
    indent
  );
}

const printValue = (definition: Extract<Definition, { kind: 'value' }>, names: Names) =>
  definition.isOptional
    ? printOptional(definition.type, 'out', names)
    : printType(definition.type, 'out', names);

/** A member that a script calls. */
function printMethod(
  name: string,
  definition: FunctionDefinition,
  names: Names,
  note?: string,
  indent = 2
): string {
  const { signatures } = definition;
  const comments = signatures.map((_, index) => overloadComment(definition, index, note, indent));
  // As methods, these two would declare how to construct the interface.
  if (name === 'new' || name === 'constructor') {
    const types = signatures.map((signature) => printSignature(shape(signature), ' => ', names));
    const type = types.length === 1 ? types[0] : types.map((one) => `(${one})`).join(' & ');
    return `${comments[0]}${name}: ${type};\n`;
  }
  return signatures
    .map(
      (signature, index) =>
        `${comments[index]}${propertyName(name)}${printSignature(shape(signature), ': ', names)};\n`
    )
    .join('');
}

const printExport = (
  { name, description, ...notes }: Notes & { name: string; description: string },
  signature: Signature,
  names: Names
) =>
  printMethod(
    name,
    { kind: 'function', description, signatures: [signature], notes },
    names,
    undefined,
    4
  );

/** What must be the same for an export to count as shared: names, types and results. */
function signatureKey({ parameters, returnValues }: Export): string {
  const key = (value: Parameter | Result) => [
    value.name ?? '',
    canonical(value.typeExpr),
    value.optional === true,
    value.variadic === true
  ];
  return JSON.stringify([parameters.map(key), returnValues.map((result) => key(result).slice(1))]);
}

/** A copy of a JSON value with sorted keys. */
function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(
    Object.entries(value)
      .sort(([a], [b]) => compare(a, b))
      .map(([key, member]) => [key, canonical(member)])
  );
}

/** The signature of an export, with the results that a caller in Lua gets. */
function exportSignature(definition: Export): Signature {
  const { lua } = definition.callerReceives;
  const { returnValues, parameters: params } = definition;
  if (lua.kind === 'none') return { params, returnValues: [] };
  if (lua.kind === 'value' && lua.typeExpr) {
    const [described] = returnValues;
    const { type = '', typeExpr, optional } = lua;
    return { params, returnValues: [{ ...described, type, typeExpr, optional }] };
  }
  const hasSameTypes =
    lua.types?.length === returnValues.length &&
    lua.types.every((type, index) => type === returnValues[index].type);
  if (lua.kind !== 'values' || !hasSameTypes) {
    throw new Error(
      `The export ${definition.name} says in callerReceives.lua that a caller gets ${JSON.stringify(lua)}, which doesn't fit its returnValues`
    );
  }
  return {
    params,
    returnValues: returnValues.map((result, index) => ({
      ...result,
      optional: lua.optionalSlots?.[index] ?? result.optional
    }))
  };
}
