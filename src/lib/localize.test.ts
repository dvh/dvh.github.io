import { describe, expect, it } from 'vitest';
import { getLocalizedData, references, talks } from './data';
import { findTranslationGaps, localizeReference } from './localize';
import type { Reference, Translations } from './schemas';

const reference: Reference = {
  id: 'example',
  group: 'ai',
  title: 'English title',
  context: 'English context',
  summary: 'English summary',
  links: [],
};

function createTranslations(references: Translations['references']): Translations {
  return { profile: { location: {} }, talks: {}, references };
}

describe('localizeReference', () => {
  it('replaces translated fields and keeps the rest', () => {
    const translations = createTranslations({ example: { summary: 'Nederlandse samenvatting' } });
    const localized = localizeReference(reference, 'nl', translations);
    expect(localized.summary).toBe('Nederlandse samenvatting');
    expect(localized.title).toBe('English title');
  });

  it('leaves English untouched', () => {
    const translations = createTranslations({ example: { summary: 'Nederlands' } });
    expect(localizeReference(reference, 'en', translations)).toBe(reference);
  });
});

describe('findTranslationGaps', () => {
  it('reports unknown ids and missing Dutch summaries', () => {
    const gaps = findTranslationGaps(
      createTranslations({ unknown: { summary: 'x' } }),
      [],
      [reference],
    );
    expect(gaps).toEqual([
      'translations.nl.json: unknown reference "unknown"',
      'reference "example" has no Dutch summary',
    ]);
  });
});

describe('site data', () => {
  it('has Dutch text for every reference and talk description', () => {
    const dutch = getLocalizedData('nl');
    expect(dutch.references).toHaveLength(references.length);
    expect(dutch.profile.location.country).toBe('Nederland');
    for (const [index, talk] of dutch.talks.entries()) {
      if (talks[index]?.description) expect(talk.description).not.toBe(talks[index]?.description);
    }
  });
});
