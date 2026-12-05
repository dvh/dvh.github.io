import { describe, expect, it } from 'vitest';
import { buildOpenApiDocument, toArticleResource, toTalkResource } from './api';
import { articles, copy, profile, references, talks } from './data';
import { buildArticles, buildOrganization, buildPerson, buildTalkEvents } from './jsonld';
import { buildLlmsFullTxt, buildLlmsTxt } from './llms';

const llmsInput = {
  profile,
  copy,
  talks,
  articles,
  references,
  resolveUrl: (path: string) => path,
};

const machineOutputs: Record<string, string> = {
  'llms.txt': buildLlmsTxt(llmsInput),
  'llms-full.txt': buildLlmsFullTxt(llmsInput),
  'talks.json': JSON.stringify(talks.map(toTalkResource)),
  'articles.json': JSON.stringify(articles.map(toArticleResource)),
  'openapi.json': JSON.stringify(buildOpenApiDocument()),
  'json-ld': JSON.stringify([
    buildPerson(profile, undefined),
    buildOrganization(profile, undefined),
    ...buildTalkEvents(talks, undefined),
    ...buildArticles(articles, undefined),
  ]),
};

describe('machine-readable outputs', () => {
  it.each(Object.keys(machineOutputs))('%s never contains a TODO', (name) => {
    expect(machineOutputs[name]).not.toMatch(/TODO/i);
  });

  it('does not publish the internal todo lists', () => {
    expect(machineOutputs['talks.json']).not.toContain('"todos"');
    expect(machineOutputs['articles.json']).not.toContain('"todos"');
  });
});

type JsonSchemaObject = { properties: Record<string, unknown>; required?: string[] };

function componentSchema(name: string): JsonSchemaObject {
  const document = buildOpenApiDocument() as {
    components: { schemas: Record<string, JsonSchemaObject> };
  };
  const schema = document.components.schemas[name];
  if (!schema) throw new Error(`Missing component schema ${name}`);
  return schema;
}

describe('OpenAPI description matches the served JSON', () => {
  it.each([
    ['Talk', talks.map(toTalkResource)],
    ['Article', articles.map(toArticleResource)],
  ] as const)('every %s has only described properties and all required ones', (name, resources) => {
    const schema = componentSchema(name);
    const described = Object.keys(schema.properties);
    for (const resource of resources) {
      for (const key of Object.keys(resource)) expect(described).toContain(key);
      for (const key of schema.required ?? []) expect(resource).toHaveProperty(key);
    }
  });

  it('declares OpenAPI 3.2', () => {
    expect(buildOpenApiDocument().openapi).toBe('3.2.0');
  });

  it('has a server that joins cleanly with the paths', () => {
    const document = buildOpenApiDocument() as { servers: { url: string }[]; paths: object };
    expect(document.servers[0]?.url).toBe('/api/v1');
    expect(buildOpenApiDocument('https://x.test/api/v1')).toMatchObject({
      servers: [{ url: 'https://x.test/api/v1' }],
    });
    expect(Object.keys(document.paths).every((path) => path.startsWith('/'))).toBe(true);
  });

  it('describes dates as full dates with their precision', () => {
    const [firstTalk] = talks;
    if (!firstTalk) throw new Error('No talks to test with');
    const talk = toTalkResource({ ...firstTalk, date: '2018' });
    expect(talk).toMatchObject({ date: '2018-01-01', datePrecision: 'year' });
    expect(componentSchema('Talk').properties['date']).toMatchObject({ format: 'date' });
  });

  it('describes the API-Version header on every response', () => {
    const document = buildOpenApiDocument() as {
      paths: Record<string, { get: { responses: Record<string, { headers?: object }> } }>;
    };
    for (const path of Object.values(document.paths)) {
      expect(path.get.responses['200']?.headers).toHaveProperty('API-Version');
    }
  });

  it('puts no default on a property that is required', () => {
    const document = buildOpenApiDocument() as {
      components: {
        schemas: Record<string, { required?: string[]; properties?: Record<string, object> }>;
      };
    };
    for (const schema of Object.values(document.components.schemas)) {
      for (const name of schema.required ?? []) {
        expect(schema.properties?.[name]).not.toHaveProperty('default');
      }
    }
  });
});

describe('JSON-LD', () => {
  it('only describes talks as Events when title, date and location are known', () => {
    const events = buildTalkEvents(talks, undefined);
    expect(events.length).toBeGreaterThan(0);
    for (const event of events) {
      expect(event).toHaveProperty('name');
      expect(event).toHaveProperty('startDate');
      expect(event).toHaveProperty('location');
    }
    // apidays Paris 2018 has a date and location but no title.
    expect(JSON.stringify(events)).not.toContain('apidays Paris 2018');
    // apidays Nordic and Apicon UK has a title but no date or location.
    expect(JSON.stringify(events)).not.toContain('apidays Nordic');
  });

  it('uses an @id for the person only when the site URL is known', () => {
    expect(buildPerson(profile, undefined)).not.toHaveProperty('@id');
    expect(buildPerson(profile, 'https://example.org/')).toHaveProperty(
      '@id',
      'https://example.org/#person',
    );
  });

  it('links the person and the one-person company both ways', () => {
    const siteUrl = 'https://vanhees.tech/';
    expect(buildPerson(profile, siteUrl)).toHaveProperty('worksFor', {
      '@id': 'https://vanhees.tech/#organization',
    });
    const organization = buildOrganization(profile, siteUrl);
    expect(organization).toMatchObject({
      name: 'vanhees.tech',
      url: 'https://vanhees.tech',
      numberOfEmployees: { value: 1 },
      employee: { '@id': 'https://vanhees.tech/#person' },
    });
  });

  it('does not use unconfirmed titles as headlines', () => {
    // Fixture: the real data may have no unconfirmed titles at any given time.
    const unconfirmed = articles.slice(0, 2).map((article) => ({
      ...article,
      isTitleConfirmed: false,
    }));
    const nodes = buildArticles(unconfirmed, undefined);
    expect(nodes.length).toBe(2);
    for (const node of nodes) {
      expect(node).not.toHaveProperty('headline');
      expect(node).not.toHaveProperty('alternativeHeadline');
    }
  });
});

describe('llms.txt', () => {
  it('presents the company, with the person behind it', () => {
    expect(machineOutputs['llms.txt']).toMatch(/^# vanhees\.tech\n/);
    expect(machineOutputs['llms-full.txt']).toMatch(/^# vanhees\.tech\n/);
    expect(machineOutputs['llms.txt']).toContain('vanhees.tech is the company of Dimitri van Hees');
  });

  it('lists every talk link, not only the first', () => {
    const talkUrls = talks.flatMap((talk) => talk.links.map((link) => link.url));
    for (const url of talkUrls) {
      expect(machineOutputs['llms.txt']).toContain(url);
      expect(machineOutputs['llms-full.txt']).toContain(url);
    }
  });
});

describe('content', () => {
  it('copies the tools-in-the-loop URL verbatim', () => {
    expect(articles.map((article) => article.url)).toContain(
      'https://developer.overheid.nl/blog/2026/07/2/tools-in-the-loop',
    );
  });
});
