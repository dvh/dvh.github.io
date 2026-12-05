import { z } from 'astro/zod';

/**
 * A date at the precision it is known: "2026", "2026-07" or "2026-12-03".
 * Never padded to a day that was not given.
 */
export const partialDateSchema = z
  .string()
  .regex(
    /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/,
    'Expected YYYY, YYYY-MM or YYYY-MM-DD',
  );

const urlSchema = z.url();

/**
 * Something that is known to be missing. Rendered visibly on the page, but never
 * emitted in JSON-LD, llms.txt or the JSON API.
 */
const todoSchema = z.string().min(1);

export const linkSchema = z.object({
  label: z.string().min(1),
  url: urlSchema,
  kind: z.enum(['slides', 'session', 'article', 'repository', 'website']),
});

export const talkSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  event: z.string().min(1),
  scope: z.enum(['international', 'dutch']),
  date: partialDateSchema.optional(),
  location: z.string().min(1).optional(),
  track: z.string().min(1).optional(),
  titles: z.array(z.string().min(1)).default([]),
  description: z.string().min(1).optional(),
  links: z.array(linkSchema).default([]),
  /** Chosen by hand: international, titled, public slides, latest version of a repeated talk. */
  isHighlight: z
    .boolean()
    .default(false)
    .describe('True for the few talks shown as highlights on the home page.'),
  todos: z.array(todoSchema).default([]),
});

export const articleSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  /** False when the title was derived from the URL slug and still needs confirming. */
  isTitleConfirmed: z.boolean().default(true),
  url: urlSchema,
  language: z.enum(['en', 'nl']),
  publisher: z.string().min(1),
  date: partialDateSchema.optional(),
  /** Authors next to Dimitri van Hees, as named on the original. */
  coAuthors: z.array(z.string().min(1)).default([]),
  todos: z.array(todoSchema).default([]),
});

export const REFERENCE_GROUPS = ['ai', 'standards', 'platforms', 'advice', 'ventures'] as const;

/** A piece of work, described by what it was, not by job title or period. */
export const referenceSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  group: z.enum(REFERENCE_GROUPS),
  title: z.string().min(1),
  /** Where or in what capacity, e.g. "Kadaster" or "Co-founder". */
  context: z.string().min(1).optional(),
  summary: z.string().min(1),
  links: z.array(linkSchema).default([]),
  /** Id of a post in articles.json with a copy on this blog. */
  blogPostId: z.string().optional(),
  /** For ventures: whether it runs, is being built, or has stopped. */
  status: z.enum(['active', 'in-development', 'discontinued']).optional(),
  /** Shown on the home page under this focus area, as proof of it. */
  focusArea: z.enum(['ai', 'apis']).optional(),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  location: z.object({ city: z.string(), country: z.string(), countryCode: z.string() }),
  roles: z.array(z.string().min(1)).min(1),
  /** Tools and standards, as names; no levels or years, which would be guesses. */
  skills: z.array(z.string().min(1)).default([]),
  experience: z.object({ apisYears: z.number().int(), governmentApisYears: z.number().int() }),
  company: z.object({
    name: z.string().min(1),
    url: urlSchema,
    employees: z.number().int().min(1),
  }),
  links: z.array(
    z.object({
      label: z.string().min(1),
      /** Absent while still a TODO. */
      url: urlSchema.optional(),
      isProfile: z.boolean().default(false),
    }),
  ),
  email: z.email().optional(),
  todos: z.array(todoSchema).default([]),
});

/** Blog page texts; one set per blog language, with the same keys. */
const blogCopySchema = z.object({
  title: z.string(),
  description: z.string(),
  intro: z.string(),
  originalLabel: z.string(),
  translatedLabel: z.string(),
  relatedWork: z.string(),
  byline: z.string(),
  and: z.string(),
  firstPublished: z.string(),
  readOriginal: z.string(),
  backToIndex: z.string(),
  postsHeading: z.string(),
  elsewhereHeading: z.string(),
  elsewhereNote: z.string(),
});

export const copySchema = z.object({
  intro: z.object({ lead: z.string(), body: z.array(z.string()) }),
  focus: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      summary: z.string(),
      points: z.array(z.string()),
    }),
  ),
  /** The overall story, on the home page right after the introduction. */
  story: z.array(z.string()),
  /** Career, newest first: work and ventures in one list, with education last. */
  timeline: z.array(z.object({ period: z.string(), title: z.string(), text: z.string() })),
  machineFriendly: z.string(),
  /** Interface strings used by shared components. */
  ui: z.object({
    skipLink: z.string(),
    navLabel: z.string(),
    homeLabel: z.string(),
    /** Title of the home page: who, then what, since people search for the name. */
    homeTitle: z.string(),
    nav: z.object({ work: z.string(), blog: z.string() }),
    languageLabel: z.string(),
    languageNames: z.object({ en: z.string(), nl: z.string() }),
    email: z.string(),
    emailTodo: z.string(),
    inLanguage: z.object({ en: z.string(), nl: z.string() }),
    upcoming: z.string(),
    status: z.object({
      active: z.string(),
      inDevelopment: z.string(),
      discontinued: z.string(),
    }),
    alsoAs: z.string(),
  }),
  pages: z.object({
    home: z.object({
      sections: z.object({
        story: z.string(),
        focus: z.string(),
        talks: z.string(),
        blog: z.string(),
      }),
      more: z.object({
        work: z.string(),
        talks: z.string(),
        blog: z.string(),
        career: z.string(),
        ventures: z.string(),
      }),
      portraitAlt: z.string(),
    }),
    work: z.object({
      title: z.string(),
      description: z.string(),
      intro: z.string(),
      careerHeading: z.string(),
      skillsHeading: z.string(),
      venturesHeading: z.string(),
      referencesHeading: z.string(),
      readPost: z.string(),
      groups: z.object({
        ai: z.string(),
        standards: z.string(),
        platforms: z.string(),
        advice: z.string(),
        ventures: z.string(),
      }),
    }),
    blog: blogCopySchema,
    notFound: z.object({
      title: z.string(),
      description: z.string(),
      status: z.string(),
      heading: z.string(),
      bodyBeforeHome: z.string(),
      homeLink: z.string(),
      bodyBeforeLlms: z.string(),
      bodyAfterLlms: z.string(),
    }),
    footer: z.object({
      profiles: z.string(),
      machines: z.string(),
      colophon: z.string(),
      styleguide: z.string(),
    }),
  }),
});

export type PartialDate = z.infer<typeof partialDateSchema>;
export type Link = z.infer<typeof linkSchema>;
export type Talk = z.infer<typeof talkSchema>;
/**
 * Dutch text for data that is English in its own file, keyed by id. Only the
 * fields that differ; a missing field falls back to the English text.
 */
export const translationsSchema = z.object({
  profile: z.object({
    location: z.object({ city: z.string().optional(), country: z.string().optional() }).strict(),
  }),
  talks: z.record(
    z.string(),
    z.object({ location: z.string().optional(), description: z.string().optional() }).strict(),
  ),
  references: z.record(
    z.string(),
    z
      .object({
        title: z.string().optional(),
        context: z.string().optional(),
        summary: z.string().optional(),
      })
      .strict(),
  ),
});

export type Translations = z.infer<typeof translationsSchema>;
export type Article = z.infer<typeof articleSchema>;
export type Reference = z.infer<typeof referenceSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Copy = z.infer<typeof copySchema>;
