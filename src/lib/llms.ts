import { blogPostPath } from './blog';
import { formatPartialDate } from './dates';
import { listCurrentVentures } from './ventures';
import {
  REFERENCE_GROUPS,
  type Article,
  type Copy,
  type Profile,
  type Reference,
  type Talk,
} from './schemas';

export interface LlmsBlogPost {
  slug: string;
  title: string;
  /** False when the English text is an AI translation of the original. */
  isOriginal: boolean;
  /** Site path of the English copy. */
  path: string;
  /** Markdown body, already passed through toPlainMarkdown. */
  body: string;
}

export interface LlmsInput {
  profile: Profile;
  copy: Copy;
  talks: readonly Talk[];
  articles: readonly Article[];
  references: readonly Reference[];
  /** English versions of the posts copied to this site's blog. */
  blogPosts?: readonly LlmsBlogPost[];
  /** Resolves a site path to the URL to publish (absolute when SITE_URL is set). */
  resolveUrl: (path: string) => string;
}

/** "a", "a and b", "a, b and c". */
function joinWithAnd(items: readonly string[]): string {
  return items.length < 2
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}

function summaryLine(profile: Profile, references: readonly Reference[]): string {
  const ventures = listCurrentVentures(references);
  const roles = profile.roles.map((role, index) => (index === 0 ? role : role.toLowerCase()));
  return (
    `${profile.company.name} is the company of ${profile.name}, ` +
    `${joinWithAnd(roles)} in ${profile.location.city}, ${profile.location.country}. ` +
    `${profile.experience.apisYears} years of experience with APIs, ${profile.experience.governmentApisYears} of them ` +
    'designing, standardising and implementing government APIs.' +
    (ventures.length > 0 ? ` Ventures: ${joinWithAnd(ventures)}.` : '')
  );
}

function talkLine(talk: Talk): string {
  const details = [talk.event, talk.track, talk.date ? formatPartialDate(talk.date) : undefined]
    .filter(Boolean)
    .join(', ');
  const firstLink = talk.links[0];
  // A linked line uses the first title as link text, so only the rest goes in the text.
  const [firstTitle, ...otherTitles] = talk.titles;
  const titlesInText = firstLink ? otherTitles : talk.titles;
  const quotedTitles = titlesInText.map((title) => `"${title}"`).join(' and ');
  const text = [quotedTitles, talk.description].filter(Boolean).join('. ');
  const otherLinks = talk.links.slice(1).map((link) => `[${link.label}](${link.url})`);
  const parts = [details, text, otherLinks.length ? `Also: ${otherLinks.join(', ')}` : '']
    .filter(Boolean)
    .map((part) => part.replace(/\.$/, ''))
    .join('. ');
  return firstLink ? `- [${firstTitle ?? talk.event}](${firstLink.url}): ${parts}` : `- ${parts}`;
}

function articleLine(
  article: Article,
  blogPost: LlmsBlogPost | undefined,
  resolveUrl: (path: string) => string,
): string {
  if (blogPost) {
    const details = [
      `first published on ${article.publisher}`,
      article.date ? formatPartialDate(article.date) : undefined,
      blogPost.isOriginal ? undefined : `AI translation of the Dutch original at ${article.url}`,
      blogPost.isOriginal ? `original at ${article.url}` : undefined,
    ]
      .filter(Boolean)
      .join(', ');
    return `- [${blogPost.title}](${resolveUrl(blogPost.path)}): ${details}`;
  }
  const details = [
    article.publisher,
    article.date ? formatPartialDate(article.date) : undefined,
    article.language === 'nl' ? 'in Dutch, English title given here' : undefined,
    article.isTitleConfirmed ? undefined : 'title derived from the URL',
  ]
    .filter(Boolean)
    .join(', ');
  return `- [${article.title}](${article.url}): ${details}`;
}

function articleLines(input: LlmsInput): string[] {
  const postsBySlug = new Map((input.blogPosts ?? []).map((post) => [post.slug, post]));
  return input.articles.map((article) =>
    articleLine(article, postsBySlug.get(article.id), input.resolveUrl),
  );
}

const FENCE_PATTERN = /^\s*(```|~~~)/;
const HEADING_PATTERN = /^(#{1,6})(\s)/;

/**
 * Pushes every Markdown heading down by `levels`, so a post's own headings sit
 * under its title in the combined file. Code blocks are left alone; a heading
 * never goes past level 6.
 */
export function demoteHeadings(markdown: string, levels: number): string {
  let isInFence = false;
  return markdown
    .split('\n')
    .map((line) => {
      if (FENCE_PATTERN.test(line)) {
        isInFence = !isInFence;
        return line;
      }
      if (isInFence) return line;
      return line.replace(
        HEADING_PATTERN,
        (_match, hashes: string, space: string) =>
          `${'#'.repeat(Math.min(6, hashes.length + levels))}${space}`,
      );
    })
    .join('\n');
}

function blogPostSection(post: LlmsBlogPost, input: LlmsInput): string[] {
  const article = input.articles.find((candidate) => candidate.id === post.slug);
  const authors = [input.profile.name, ...(article?.coAuthors ?? [])].join(', ');
  return [
    `### ${post.title}`,
    '',
    `By ${authors}.${article?.date ? ` ${formatPartialDate(article.date)}.` : ''} ` +
      (post.isOriginal ? 'Original text.' : 'AI translation of the Dutch original.') +
      (article ? ` First published at ${article.url}` : ''),
    '',
    // The post title is ###, so the post's own ## becomes ####.
    demoteHeadings(post.body, 2),
    '',
  ];
}

function contactLines(profile: Profile): string[] {
  const linkedIn = profile.links.find((link) => link.label === 'LinkedIn')?.url;
  return [
    ...(profile.email ? [`- Email: [${profile.email}](mailto:${profile.email})`] : []),
    ...(linkedIn ? [`- [LinkedIn](${linkedIn})`] : []),
  ];
}

/** The focus areas in one line, built from the cards: the term before each colon. */
function focusLine(copy: LlmsInput['copy']): string {
  const areas = copy.focus.map((area) => {
    const terms = area.points.map((point) => (point.split(':')[0] ?? point).replace(/\.$/, ''));
    return `${area.title} (${terms.join(', ')})`;
  });
  return `Focus: ${joinWithAnd(areas)}.`;
}

const STATUS_LABELS = {
  active: 'active',
  'in-development': 'in development',
  discontinued: 'discontinued',
} as const;

function ventureLine(reference: Reference, resolveUrl: (path: string) => string): string {
  const line = referenceLine(reference, resolveUrl);
  return reference.status
    ? line.replace(/^- \*\*(.+?)\*\*/, `- **$1** [${STATUS_LABELS[reference.status]}]`)
    : line;
}

/** Skills as one line, or nothing when there are none. */
export function skillsLines(profile: Profile): string[] {
  return profile.skills.length > 0 ? [`Skills: ${profile.skills.join(', ')}.`, ''] : [];
}

function profileLinkLines(profile: Profile): string[] {
  return profile.links.flatMap((link) => (link.url ? [`- [${link.label}](${link.url})`] : []));
}

/** Talks worth a line: a title or a link. A bare event name tells a reader nothing. */
function listedTalks(talks: readonly Talk[]): readonly Talk[] {
  return talks.filter((talk) => talk.titles.length > 0 || talk.links.length > 0);
}

function slidesLine(profile: Profile): string[] {
  const slides = profile.links.find((link) => link.label === 'Slides')?.url;
  return slides ? [`- [Talks and slides](${slides}): every talk with its slides, on GitHub`] : [];
}

export function buildLlmsTxt(input: LlmsInput): string {
  const { profile, copy, talks, resolveUrl } = input;
  return [
    `# ${profile.company.name}`,
    '',
    `> ${summaryLine(profile, input.references)}`,
    '',
    ...copy.intro.body.flatMap((paragraph) => [paragraph, '']),
    focusLine(copy),
    '',
    ...skillsLines(profile),
    '## Contact',
    '',
    ...contactLines(profile),
    '',
    '## Pages',
    '',
    `- [Home](${resolveUrl('/')}): introduction, what vanhees.tech does with references as proof, the story, talk highlights and recent posts`,
    `- [Work](${resolveUrl('/work/')}): skills, references by topic, ventures with their status, and the career timeline`,
    ...slidesLine(profile),
    `- [Blog](${resolveUrl('/blog/')}): blog posts in English`,
    `- Dutch versions of every page: [Home](${resolveUrl('/nl/')}), [Work](${resolveUrl('/nl/work/')}), [Blog](${resolveUrl('/nl/blog/')})`,
    `- [Full text for LLMs](${resolveUrl('/llms-full.txt')}): everything on this site as one Markdown file`,
    '',
    '## Talks',
    '',
    ...listedTalks(talks).map(talkLine),
    '',
    '## Blog',
    '',
    ...articleLines(input),
    '',
    '## Data',
    '',
    `- [OpenAPI 3.2 description](${resolveUrl('/api/v1/openapi.json')}): describes the endpoints below`,
    `- [Talks as JSON](${resolveUrl('/api/v1/talks.json')})`,
    `- [Articles as JSON](${resolveUrl('/api/v1/articles.json')})`,
    '',
    '## Links',
    '',
    ...profileLinkLines(profile),
    '',
  ].join('\n');
}

function referenceLine(reference: Reference, resolveUrl: (path: string) => string): string {
  const links = [
    ...(reference.blogPostId
      ? [`[Blog post](${resolveUrl(blogPostPath(reference.blogPostId, 'en'))})`]
      : []),
    ...reference.links.map((link) => `[${link.label}](${link.url})`),
  ];
  return (
    `- **${reference.title}**${reference.context ? ` (${reference.context})` : ''}: ` +
    reference.summary +
    (links.length ? ` ${links.join(', ')}` : '')
  );
}

export function buildLlmsFullTxt(input: LlmsInput): string {
  const { profile, copy, talks, references, resolveUrl } = input;
  const groupTitles = copy.pages.work.groups;
  const referenceLines = REFERENCE_GROUPS.filter((group) => group !== 'ventures').flatMap(
    (group) => {
      const entries = references.filter((reference) => reference.group === group);
      if (entries.length === 0) return [];
      return [
        `#### ${groupTitles[group]}`,
        '',
        ...entries.map((reference) => referenceLine(reference, resolveUrl)),
        '',
      ];
    },
  );
  return [
    `# ${profile.company.name}`,
    '',
    `> ${summaryLine(profile, input.references)}`,
    '',
    copy.intro.lead,
    '',
    ...copy.intro.body.flatMap((paragraph) => [paragraph, '']),
    '## Contact',
    '',
    ...contactLines(profile),
    '',
    '## Focus',
    '',
    ...copy.focus.flatMap((area) => [
      `### ${area.title}`,
      '',
      area.summary,
      '',
      ...area.points.map((point) => `- ${point}`),
      '',
    ]),
    '## Story',
    '',
    ...copy.story.flatMap((paragraph) => [paragraph, '']),
    '## Work',
    '',
    ...(profile.skills.length > 0 ? ['### Skills', '', profile.skills.join(', '), ''] : []),
    '### References',
    '',
    ...referenceLines,
    '### Ventures',
    '',
    ...references
      .filter((reference) => reference.group === 'ventures')
      .map((reference) => ventureLine(reference, resolveUrl)),
    '',
    '### Career',
    '',
    ...copy.timeline.map((entry) => `- ${entry.period}, ${entry.title}: ${entry.text}`),
    '',
    '## Talks',
    '',
    ...listedTalks(talks).map(talkLine),
    '',
    '## Blog',
    '',
    ...articleLines(input),
    '',
    ...((input.blogPosts ?? []).length > 0
      ? [
          '## Blog posts',
          '',
          ...(input.blogPosts ?? []).flatMap((post) => blogPostSection(post, input)),
        ]
      : []),
    '## Links',
    '',
    ...profileLinkLines(profile),
    '',
  ].join('\n');
}
