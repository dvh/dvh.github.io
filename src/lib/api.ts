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

function toComponentSchema(schema: z.ZodType, description: string): Record<string, unknown> {
  // OpenAPI 3.2, like 3.1, uses JSON Schema 2020-12, which is what zod emits. The $schema
  // keyword is implied by the OAS document, so it is dropped here.
  const jsonSchema: Record<string, unknown> = {
    ...(z.toJSONSchema(schema, { io: 'output' }) as Record<string, unknown>),
  };
  delete jsonSchema['$schema'];
  return { ...jsonSchema, description };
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
export function buildOpenApiDocument(): Record<string, unknown> {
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
    servers: [{ url: './', description: 'Relative to this document' }],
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
