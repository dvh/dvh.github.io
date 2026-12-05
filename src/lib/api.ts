import { z } from 'astro/zod';
import { articleSchema, talkSchema, type Article, type Talk } from './schemas';

/** Public shapes: the internal TODO lists are never published. */
export const talkResourceSchema = talkSchema.omit({ todos: true });
export const articleResourceSchema = articleSchema.omit({ todos: true });

export type TalkResource = z.infer<typeof talkResourceSchema>;
export type ArticleResource = z.infer<typeof articleResourceSchema>;

export function toTalkResource(talk: Talk): TalkResource {
  return talkResourceSchema.parse(talk);
}

export function toArticleResource(article: Article): ArticleResource {
  return articleResourceSchema.parse(article);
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
 * `serverUrl` is relative to where the document is served: "." next to the
 * files in /api/, "./api" for the copy at the site root.
 */
export function buildOpenApiDocument(serverUrl = '.'): Record<string, unknown> {
  return {
    openapi: '3.2.0',
    info: {
      title: 'vanhees.tech: talks and articles',
      version: '1.0.0',
      description:
        'A static, read-only API with the talks and articles listed on this site. ' +
        'Files are generated at build time; there are no query parameters.',
      contact: { name: 'vanhees.tech', url: 'https://vanhees.tech' },
    },
    servers: [{ url: serverUrl, description: 'Relative to this document' }],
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
      schemas: {
        Talk: toComponentSchema(talkResourceSchema, 'A talk or a group of sessions at one event.'),
        Article: toComponentSchema(articleResourceSchema, 'A published article or blog post.'),
      },
    },
  };
}
