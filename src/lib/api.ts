import { z } from 'astro/zod';
import { toFullDate } from './dates';
import { articleSchema, talkSchema, type Article, type Talk } from './schemas';

/** The version of the API, in info.version and in the API-Version header. */
export const API_VERSION = '1.0.0';

/** Where the files are served; the major version is part of the path. */
export const API_BASE_PATH = '/api/v1';

/**
 * A full ISO date (format: date) plus its precision, instead of the partial
 * dates used inside the site: the Dutch API Design Rules require format date.
 */
const datedFields = {
  date: z.iso
    .date()
    .optional()
    .describe('Full date. When only the year or month is known, the first day of it.'),
  datePrecision: z
    .enum(['year', 'month', 'day'])
    .optional()
    .describe('How much of date is known: the year, the month or the exact day.'),
};

/** Public shapes: the internal TODO lists are never published. */
export const talkResourceSchema = talkSchema.omit({ todos: true, date: true }).extend(datedFields);
export const articleResourceSchema = articleSchema
  .omit({ todos: true, date: true })
  .extend(datedFields);

export type TalkResource = z.infer<typeof talkResourceSchema>;
export type ArticleResource = z.infer<typeof articleResourceSchema>;

function withFullDate<T extends { date?: string | undefined }>(
  item: T,
): Omit<T, 'date'> & Partial<ReturnType<typeof toFullDate>> {
  const { date, ...rest } = item;
  return date ? { ...rest, ...toFullDate(date) } : rest;
}

export function toTalkResource(talk: Talk): TalkResource {
  return talkResourceSchema.parse(withFullDate(talk));
}

export function toArticleResource(article: Article): ArticleResource {
  return articleResourceSchema.parse(withFullDate(article));
}

/**
 * Drops `default` from the properties. The published files always contain
 * every property, so those are required, and a default on a required
 * property has no effect.
 */
function withoutDefaults(jsonSchema: Record<string, unknown>): Record<string, unknown> {
  const properties = jsonSchema['properties'];
  if (!properties || typeof properties !== 'object') return jsonSchema;
  const cleaned = Object.fromEntries(
    Object.entries(properties as Record<string, Record<string, unknown>>).map(
      ([name, property]) => [
        name,
        Object.fromEntries(Object.entries(property).filter(([key]) => key !== 'default')),
      ],
    ),
  );
  return { ...jsonSchema, properties: cleaned };
}

function toComponentSchema(schema: z.ZodType, description: string): Record<string, unknown> {
  // OpenAPI 3.2, like 3.1, uses JSON Schema 2020-12, which is what zod emits. The $schema
  // keyword is implied by the OAS document, so it is dropped here.
  const jsonSchema: Record<string, unknown> = {
    ...(z.toJSONSchema(schema, { io: 'output' }) as Record<string, unknown>),
  };
  delete jsonSchema['$schema'];
  return { ...withoutDefaults(jsonSchema), description };
}

const collectionResponse = (schemaName: string, description: string): Record<string, unknown> => ({
  description,
  headers: { 'API-Version': { $ref: '#/components/headers/API-Version' } },
  content: {
    'application/json': {
      schema: { type: 'array', items: { $ref: `#/components/schemas/${schemaName}` } },
    },
  },
});

/**
 * OpenAPI 3.2 description of the static API. Component schemas are generated
 * from the same zod schemas that validate the content, so they cannot drift.
 */
/**
 * `serverUrl` is the absolute https URL of API_BASE_PATH when the site URL is
 * known; every copy of the document then points at the same files.
 */
export function buildOpenApiDocument(serverUrl: string = API_BASE_PATH): Record<string, unknown> {
  return {
    openapi: '3.2.0',
    info: {
      title: 'vanhees.tech: talks and articles',
      version: API_VERSION,
      description:
        'A static, read-only API with the talks and articles listed on this site. ' +
        'Files are generated at build time; there are no query parameters.',
      contact: { name: 'vanhees.tech', url: 'https://vanhees.tech', email: 'dimitri@vanhees.tech' },
    },
    servers: [{ url: serverUrl, description: 'Static files, version 1' }],
    paths: {
      '/talks.json': {
        get: {
          operationId: 'listTalks',
          summary: 'List talks',
          description: 'All talks, newest first.',
          tags: ['Talks'],
          responses: { '200': collectionResponse('Talk', 'All talks.') },
        },
      },
      '/articles.json': {
        get: {
          operationId: 'listArticles',
          summary: 'List articles',
          description: 'All articles, newest first. Undated articles come last.',
          tags: ['Articles'],
          responses: { '200': collectionResponse('Article', 'All articles.') },
        },
      },
    },
    tags: [
      // summary is new in OpenAPI 3.2: a short display name next to the description.
      { name: 'Talks', summary: 'Talks', description: 'Conference talks and sessions.' },
      { name: 'Articles', summary: 'Articles', description: 'Blog posts and articles.' },
    ],
    components: {
      headers: {
        // Described as the Design Rules require. The static host (GitHub Pages)
        // cannot set response headers, so it is not actually sent yet.
        'API-Version': {
          description:
            'Full version of the API. Not sent by the current static host; see info.version.',
          schema: { type: 'string', example: API_VERSION },
        },
      },
      schemas: {
        Talk: toComponentSchema(talkResourceSchema, 'A talk or a group of sessions at one event.'),
        Article: toComponentSchema(articleResourceSchema, 'A published article or blog post.'),
      },
    },
  };
}
