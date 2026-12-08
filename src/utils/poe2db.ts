import type { Poe2EntityRef } from '../types/patch';

/**
 * Converts a Path of Exile 2 gem, unique item, ascendancy, or keystone name
 * into a verified poe2db.tw URL slug (strips apostrophes, replaces spaces with underscores).
 */
export function toPoe2DbSlug(name: string): string {
  const cleaned = name
    .trim()
    .replace(/['’`]/g, '')
    .replace(/\s+/g, '_');
  return encodeURIComponent(cleaned).replace(/%2F/gi, '_');
}

export function getPoe2DbUrl(name: string, locale: 'ru' | 'us' = 'ru'): string {
  return `https://poe2db.tw/${locale}/${toPoe2DbSlug(name)}`;
}

export function getPoe2DbSearchUrl(name: string, locale: 'ru' | 'us' = 'ru'): string {
  return `https://poe2db.tw/${locale}/search?q=${encodeURIComponent(name.trim())}`;
}

export interface TextSegment {
  type: 'text' | 'entity';
  value: string;
  entity?: Poe2EntityRef;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Splits raw patch note text into safe plain-text and interactive PoE2DB entity segments.
 * Uses longest-match-first matching on word boundaries to avoid partial inside-word highlights.
 */
export function tokenizeEntities(
  text: string,
  dictionary: Poe2EntityRef[],
): TextSegment[] {
  if (!text || dictionary.length === 0) {
    return text ? [{ type: 'text', value: text }] : [];
  }

  const byName = new Map<string, Poe2EntityRef>();
  for (const item of dictionary) {
    if (item.name.trim().length >= 3 && !byName.has(item.name)) {
      byName.set(item.name, item);
    }
  }

  const sortedNames = Array.from(byName.keys()).sort((a, b) => b.length - a.length);
  if (sortedNames.length === 0) {
    return [{ type: 'text', value: text }];
  }

  const pattern = new RegExp(
    `(?<![A-Za-z0-9_])(${sortedNames.map(escapeRegExp).join('|')})(?![A-Za-z0-9_])`,
    'g',
  );

  const segments: TextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    const start = match.index;
    const matchedName = match[1];
    if (start > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, start) });
    }
    segments.push({
      type: 'entity',
      value: matchedName,
      entity: byName.get(matchedName),
    });
    lastIndex = start + matchedName.length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return segments;
}
