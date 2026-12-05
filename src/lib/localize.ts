import type { Language } from './i18n';
import type { Profile, Reference, Talk, Translations } from './schemas';

/** Fields copied from a translation only when it has them; absent means "keep the English". */
function overlay<T extends object>(
  base: T,
  translation: { [Key in keyof T]?: T[Key] | undefined } | undefined,
): T {
  if (!translation) return base;
  const defined = Object.fromEntries(
    Object.entries(translation).filter(([, value]) => value !== undefined),
  );
  return { ...base, ...defined };
}

export function localizeProfile(
  profile: Profile,
  language: Language,
  translations: Translations,
): Profile {
  if (language === 'en') return profile;
  return { ...profile, location: overlay(profile.location, translations.profile.location) };
}

export function localizeTalk(talk: Talk, language: Language, translations: Translations): Talk {
  if (language === 'en') return talk;
  return overlay(talk, translations.talks[talk.id]);
}

export function localizeReference(
  reference: Reference,
  language: Language,
  translations: Translations,
): Reference {
  if (language === 'en') return reference;
  return overlay(reference, translations.references[reference.id]);
}

/**
 * Problems that would leave English text on a Dutch page or a translation that
 * goes nowhere: unknown ids, and English text without a Dutch counterpart.
 */
export function findTranslationGaps(
  translations: Translations,
  talks: readonly Talk[],
  references: readonly Reference[],
): string[] {
  const gaps: string[] = [];
  const talkIds = new Set(talks.map((talk) => talk.id));
  const referenceIds = new Set(references.map((reference) => reference.id));
  for (const id of Object.keys(translations.talks)) {
    if (!talkIds.has(id)) gaps.push(`translations.nl.json: unknown talk "${id}"`);
  }
  for (const id of Object.keys(translations.references)) {
    if (!referenceIds.has(id)) gaps.push(`translations.nl.json: unknown reference "${id}"`);
  }
  for (const talk of talks) {
    if (talk.description && !translations.talks[talk.id]?.description) {
      gaps.push(`talk "${talk.id}" has no Dutch description`);
    }
  }
  for (const reference of references) {
    if (!translations.references[reference.id]?.summary) {
      gaps.push(`reference "${reference.id}" has no Dutch summary`);
    }
  }
  return gaps;
}
