// Turns descriptions of sdk.json into doc comments.

import type { Facts, Notes, Parameter, Result } from './sdk.mts';

const columns = 100;

const units: Record<string, string> = {
  deg: 'degrees',
  m: 'metres',
  ms: 'milliseconds',
  rad: 'radians',
  s: 'seconds'
};

/** Splits one line of text into lines of at most `width`. */
function wrap(text: string, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (line === '') line = word;
    // A word that starts with `@` would become a tag at the start of a line.
    else if (line.length + 1 + word.length <= width || word.startsWith('@')) line += ` ${word}`;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

/** Puts words such as `@americasm-lib/init.lua` in backticks, or they would start a tag. */
function escapeTags(text: string): string {
  const tag = /^@(?:param \S+|returns|throws|deprecated)(?=\s|$)/.exec(text)?.[0] ?? '';
  return (
    tag +
    text
      .slice(tag.length)
      .split(/(`[^`]*`)/)
      .map((part, index) =>
        index % 2 === 1 ? part : part.replace(/(?<=^|[\s(])@[^\s,;)`]*[^\s,;)`.:]/g, '`$&`')
      )
      .join('')
  );
}

/** A doc comment of these paragraphs and tags, ending in a line break, or nothing without any. */
export function docComment(blocks: (string | undefined)[], indent = 0): string {
  const width = columns - indent - ' * '.length;
  const lines = blocks
    .filter((block) => block !== undefined)
    .flatMap((block) => escapeTags(block).split(/\r?\n/))
    .flatMap((line) => wrap(line.replaceAll('*/', '*\\/'), width));
  if (lines.length === 0) return '';
  if (lines.length === 1 && lines[0].length <= columns - indent - '/**  */'.length) {
    return `/** ${lines[0]} */\n`;
  }
  return `/**\n${lines.map((line) => ` * ${line}\n`).join('')} */\n`;
}

/** Joins texts to sentences, with a full stop after each. */
export function sentences(...texts: (string | undefined | false)[]): string | undefined {
  const joined = texts
    .map((text) => (text ? text.trim() : ''))
    .filter(Boolean)
    .map((text, index, all) =>
      index === all.length - 1 || /[.!?:]$/.test(text) ? text : `${text}.`
    )
    .join(' ');
  return joined || undefined;
}

function range(min: number | undefined, max: number | undefined, unit: string) {
  const suffix = unit && ` ${unit}`;
  if (min !== undefined && max !== undefined) return `From ${min} to ${max}${suffix}.`;
  if (min !== undefined) return `At least ${min}${suffix}.`;
  if (max !== undefined) return `At most ${max}${suffix}.`;
  return undefined;
}

/** The description of a value, with the facts that it doesn't mention itself. */
export function describeValue(value: Facts): string | undefined {
  const text = value.description?.trim() ?? '';
  const mentions = (...parts: (string | number | undefined)[]) =>
    parts.every((part) => part === undefined || text.includes(String(part)));
  const unit = units[value.unit ?? ''] ?? value.unit;
  const hasUnitInText =
    unit !== undefined &&
    [unit, unit.replace('metres', 'meters')].some((one) =>
      text.toLowerCase().includes(one.toLowerCase())
    );

  return sentences(
    text,
    unit !== undefined && !hasUnitInText ? `In ${unit}.` : undefined,
    mentions(value.min, value.max) ? undefined : range(value.min, value.max, ''),
    mentions(value.minLength, value.maxLength)
      ? undefined
      : range(value.minLength, value.maxLength, 'characters'),
    mentions(value.minItems, value.maxItems)
      ? undefined
      : range(value.minItems, value.maxItems, 'items'),
    value.default === undefined || value.default === null || /default/i.test(text)
      ? undefined
      : `${JSON.stringify(value.default)} by default.`
  );
}

/** The paragraphs and tags of a function's doc comment. */
export function describeFunction(
  description: string | undefined,
  signature: { params: Parameter[]; returnValues: Result[] } & Notes,
  parameterNames: string[]
): (string | undefined)[] {
  const results = signature.returnValues
    .map((result) => {
      const text = describeValue(result);
      const isNamed = signature.returnValues.length > 1 && /^\w+$/.test(result.name ?? '');
      return text && isNamed ? sentences(`\`${result.name}\`: ${text}`) : text;
    })
    .filter((text) => text !== undefined);

  return [
    sentences(
      description,
      signature.maturity === 'stub' && 'Does nothing: it only exists so converted scripts load.',
      signature.maturityNote,
      signature.yields && 'It can wait, so call it inside a thread.'
    ),
    ...signature.params.map((parameter, index) => {
      const text = describeValue(parameter);
      return text && `@param ${parameterNames[index]} ${text}`;
    }),
    results.length > 0 ? `@returns ${sentences(...results)}` : undefined,
    ...(signature.raises ?? []).map(
      ({ when, message }) => `@throws ${sentences(when, message && `\`${message}\``)}`
    ),
    describeDeprecation(signature)
  ];
}

export function describeDeprecation({ deprecated }: Notes): string | undefined {
  if (!deprecated) return undefined;
  return `@deprecated ${
    sentences(deprecated.note, deprecated.replacement && `Use \`${deprecated.replacement}\`.`) ?? ''
  }`;
}
