import type { Article, Profile, Talk } from './schemas';

type JsonLdNode = Record<string, unknown>;

export const PERSON_FRAGMENT = '#person';
export const ORGANIZATION_FRAGMENT = '#organization';

/** Areas of expertise taken from the focus section of the brief. */
/** Topics next to the skills: what the work is about, beyond the tools. */
const KNOWS_ABOUT_TOPICS = [
  'API-first architecture',
  'Developer experience',
  'API registers',
  'API linting and validation',
  'Agentic coding',
  'Multi-agent systems',
];

function personReference(siteUrl: string | undefined): JsonLdNode {
  return siteUrl
    ? { '@id': `${siteUrl}${PERSON_FRAGMENT}` }
    : { '@type': 'Person', name: 'Dimitri van Hees' };
}

export function buildPerson(profile: Profile, siteUrl: string | undefined): JsonLdNode {
  const sameAs = profile.links.filter((link) => link.isProfile && link.url).map((link) => link.url);
  return {
    '@type': 'Person',
    ...(siteUrl ? { '@id': `${siteUrl}${PERSON_FRAGMENT}`, url: siteUrl } : {}),
    name: profile.name,
    jobTitle: profile.roles,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.city,
      addressCountry: profile.location.countryCode,
    },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Tilburg University' },
    knowsAbout: [...new Set([...profile.skills, ...KNOWS_ABOUT_TOPICS])],
    ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
    worksFor: siteUrl
      ? { '@id': `${siteUrl}${ORGANIZATION_FRAGMENT}` }
      : { '@type': 'Organization', name: profile.company.name },
    sameAs,
  };
}

/** The site itself, published by the company. */
export function buildWebSite(profile: Profile, siteUrl: string | undefined): JsonLdNode {
  return {
    '@type': 'WebSite',
    ...(siteUrl ? { '@id': `${siteUrl}#website`, url: siteUrl } : {}),
    name: profile.company.name,
    inLanguage: 'en',
    publisher: siteUrl
      ? { '@id': `${siteUrl}${ORGANIZATION_FRAGMENT}` }
      : { '@type': 'Organization', name: profile.company.name },
  };
}

/** The company: a one-person organisation that employs the person. */
export function buildOrganization(profile: Profile, siteUrl: string | undefined): JsonLdNode {
  return {
    '@type': 'Organization',
    ...(siteUrl ? { '@id': `${siteUrl}${ORGANIZATION_FRAGMENT}` } : {}),
    name: profile.company.name,
    url: profile.company.url,
    numberOfEmployees: { '@type': 'QuantitativeValue', value: profile.company.employees },
    employee: personReference(siteUrl),
  };
}

/**
 * Event nodes for talks that have the fields an Event needs: exactly one known
 * title, a date and a location. Others are left out rather than half-described.
 */
export function buildTalkEvents(talks: readonly Talk[], siteUrl: string | undefined): JsonLdNode[] {
  return talks.flatMap((talk) => {
    const [title, ...otherTitles] = talk.titles;
    if (!title || otherTitles.length > 0 || !talk.date || !talk.location) return [];
    const slides = talk.links.find((link) => link.kind === 'slides');
    return [
      {
        '@type': 'Event',
        name: title,
        startDate: talk.date,
        location: { '@type': 'Place', name: talk.location },
        superEvent: { '@type': 'Event', name: talk.event },
        performer: personReference(siteUrl),
        ...(talk.links[0] ? { url: (slides ?? talk.links[0]).url } : {}),
        ...(slides
          ? { workPerformed: { '@type': 'PresentationDigitalDocument', url: slides.url } }
          : {}),
      },
    ];
  });
}

/**
 * Article nodes. Dutch posts carry their English title as alternativeHeadline,
 * because the original headline is Dutch and not part of the data. Titles that
 * still need confirming are left out.
 */
export function buildArticles(
  articles: readonly Article[],
  siteUrl: string | undefined,
): JsonLdNode[] {
  return articles.map((article) => {
    const headline = article.isTitleConfirmed
      ? article.language === 'en'
        ? { headline: article.title }
        : { alternativeHeadline: article.title }
      : {};
    return {
      '@type': article.publisher === 'developer.overheid.nl' ? 'BlogPosting' : 'Article',
      ...headline,
      url: article.url,
      inLanguage: article.language,
      publisher: { '@type': 'Organization', name: article.publisher },
      author: personReference(siteUrl),
      ...(article.date ? { datePublished: article.date } : {}),
    };
  });
}

export interface BlogPostingInput {
  article: Article;
  title: string;
  language: 'en' | 'nl';
  isOriginal: boolean;
  /** Absolute URL of this copy, when SITE_URL is set. */
  url: string | undefined;
}

/**
 * A copy of a post on this site. The author's own text points at the original
 * with isBasedOn; an AI translation is a translationOfWork of the original.
 */
export function buildBlogPosting(input: BlogPostingInput, siteUrl: string | undefined): JsonLdNode {
  const { article, title, language, isOriginal, url } = input;
  const original = {
    '@type': 'BlogPosting',
    url: article.url,
    inLanguage: article.language,
    publisher: { '@type': 'Organization', name: article.publisher },
  };
  return {
    '@type': 'BlogPosting',
    headline: title,
    ...(url ? { url } : {}),
    inLanguage: language,
    author: [
      personReference(siteUrl),
      ...article.coAuthors.map((name) => ({ '@type': 'Person', name })),
    ],
    ...(article.date ? { datePublished: article.date } : {}),
    ...(isOriginal ? { isBasedOn: original } : { translationOfWork: original }),
  };
}

export function wrapGraph(nodes: readonly JsonLdNode[]): JsonLdNode {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Serialises JSON-LD for a script tag; escapes "<" so content cannot close the tag. */
export function serializeJsonLd(value: JsonLdNode): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
