import type { Article } from './schemas';
import { LANGUAGES, localizedPath, type Language } from './i18n';

/** The blog has every post in every site language. */
export const BLOG_LANGUAGES = LANGUAGES;
export type BlogLanguage = Language;

/** One Markdown file of the blog collection, as the pairing needs it. */
export interface BlogEntryInput {
  /** Collection id, "<article id>/<language>", from src/content/blog/<article id>/<language>.md. */
  id: string;
  data: { title: string; isOriginal: boolean };
}

export interface BlogVersion {
  entryId: string;
  language: BlogLanguage;
  title: string;
  /** True for the author's own text, false for an AI translation of it. */
  isOriginal: boolean;
}

/** An article from articles.json with a copy on this site in every blog language. */
export interface BlogPost {
  slug: string;
  article: Article;
  versions: Record<BlogLanguage, BlogVersion>;
}

function isBlogLanguage(value: string): value is BlogLanguage {
  return (BLOG_LANGUAGES as readonly string[]).includes(value);
}

/**
 * Pairs the Markdown copies with their articles, newest first (the order of
 * `articles`). Throws on anything that would publish a misleading page: a copy
 * without an article, a missing language, or an "original" in a language the
 * article was not written in.
 */
export function pairBlogPosts(
  articles: readonly Article[],
  entries: readonly BlogEntryInput[],
): BlogPost[] {
  const versionsBySlug = new Map<string, Partial<Record<BlogLanguage, BlogVersion>>>();
  for (const entry of entries) {
    const [slug, language, ...rest] = entry.id.split('/');
    if (!slug || !language || rest.length > 0 || !isBlogLanguage(language)) {
      throw new Error(`Blog file "${entry.id}" must be src/content/blog/<article id>/<en|nl>.md`);
    }
    const versions = versionsBySlug.get(slug) ?? {};
    versions[language] = {
      entryId: entry.id,
      language,
      title: entry.data.title,
      isOriginal: entry.data.isOriginal,
    };
    versionsBySlug.set(slug, versions);
  }

  const knownIds = new Set(articles.map((article) => article.id));
  for (const slug of versionsBySlug.keys()) {
    if (!knownIds.has(slug)) {
      throw new Error(`Blog post "${slug}" has no entry with that id in src/data/articles.json`);
    }
  }

  return articles.flatMap((article) => {
    const versions = versionsBySlug.get(article.id);
    if (!versions) return [];
    for (const language of BLOG_LANGUAGES) {
      const version = versions[language];
      if (!version) throw new Error(`Blog post "${article.id}" has no ${language}.md`);
      const shouldBeOriginal = language === article.language;
      if (version.isOriginal !== shouldBeOriginal) {
        throw new Error(
          `Blog post "${article.id}/${language}.md": isOriginal must be ${shouldBeOriginal}, ` +
            `because the article was written in "${article.language}"`,
        );
      }
    }
    return [{ slug: article.id, article, versions: versions as Record<BlogLanguage, BlogVersion> }];
  });
}

/** Site path of a post in a language: English at /blog/, Dutch at /nl/blog/. */
export function blogPostPath(slug: string, language: BlogLanguage): string {
  return localizedPath(`/blog/${slug}/`, language);
}

export function blogIndexPath(language: BlogLanguage): string {
  return localizedPath('/blog/', language);
}

export function otherLanguage(language: BlogLanguage): BlogLanguage {
  return language === 'en' ? 'nl' : 'en';
}

/**
 * Markdown of a post for text outputs such as llms-full.txt. Images point at
 * build-hashed files, so they become a text reference to their alt text.
 */
export function toPlainMarkdown(body: string): string {
  return body
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, (_match, alt: string) => (alt ? `[Image: ${alt}]` : ''))
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const HEADING_LINE = /^\s{0,3}#{1,6}\s+/;

function toPlainLine(markdown: string): string {
  return (
    markdown
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      // Struck-through text is what the author took back.
      .replace(/~~[^~]*~~/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * The opening text of a post as one plain line of at most `maxLength`
 * characters, for a meta description. It stops at the first heading after
 * some text, so a section title does not run into the summary. Images go,
 * links keep their text, and the cut falls on a word boundary.
 */
export function summarizeMarkdown(body: string, maxLength = 160): string {
  const parts: string[] = [];
  for (const block of body.split(/\n\s*\n/)) {
    const line = toPlainLine(block);
    if (!line) continue;
    if (HEADING_LINE.test(block) && parts.length > 0) break;
    // A heading has no full stop of its own; give it one so it reads as a sentence.
    parts.push(HEADING_LINE.test(block) && !/[.!?:]$/.test(line) ? `${line}.` : line);
    if (parts.join(' ').length >= maxLength) break;
  }
  const text = parts.join(' ');
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[,.;:]$/, '')}…`;
}
