import { z } from 'astro/zod';
import articlesJson from '../data/articles.json';
import copyJson from '../data/copy.json';
import copyNlJson from '../data/copy.nl.json';
import profileJson from '../data/profile.json';
import referencesJson from '../data/references.json';
import talksJson from '../data/talks.json';
import translationsNlJson from '../data/translations.nl.json';
import { compareDatesDescending } from './dates';
import type { Language } from './i18n';
import { findTranslationGaps, localizeProfile, localizeReference, localizeTalk } from './localize';
import {
  articleSchema,
  copySchema,
  profileSchema,
  referenceSchema,
  talkSchema,
  translationsSchema,
  type Article,
  type Copy,
  type Profile,
  type Reference,
  type Talk,
} from './schemas';

function assertUniqueIds(collectionName: string, entries: readonly { id: string }[]): void {
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.id)) throw new Error(`Duplicate id "${entry.id}" in ${collectionName}`);
    seen.add(entry.id);
  }
}

// Parsing at import time makes the build fail on invalid content, not the page.
export const profile: Profile = profileSchema.parse(profileJson);
export const copy: Copy = copySchema.parse(copyJson);
/** Site texts per language. `copy` is the English set, used by the machine outputs. */
export const copies: Record<Language, Copy> = { en: copy, nl: copySchema.parse(copyNlJson) };
const translationsNl = translationsSchema.parse(translationsNlJson);
/** References in file order, which is the editorial order within each group. */
export const references: readonly Reference[] = z.array(referenceSchema).parse(referencesJson);

/** Talks in file order. The file order is the editorial order (international highlights first). */
export const talks: readonly Talk[] = z.array(talkSchema).parse(talksJson);

/** Articles, newest first; undated articles keep their file order at the end. */
export const articles: readonly Article[] = [...z.array(articleSchema).parse(articlesJson)].sort(
  (first, second) => compareDatesDescending(first.date, second.date),
);

assertUniqueIds('talks', talks);
assertUniqueIds('articles', articles);
assertUniqueIds('references', references);

const translationGaps = findTranslationGaps(translationsNl, talks, references);
if (translationGaps.length > 0) throw new Error(translationGaps.join('\n'));

/** Profile, talks and references with the texts of a language. */
export function getLocalizedData(language: Language): {
  profile: Profile;
  talks: readonly Talk[];
  references: readonly Reference[];
} {
  return {
    profile: localizeProfile(profile, language, translationsNl),
    talks: talks.map((talk) => localizeTalk(talk, language, translationsNl)),
    references: references.map((reference) =>
      localizeReference(reference, language, translationsNl),
    ),
  };
}
