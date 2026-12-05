import { describe, expect, it } from 'vitest';
import {
  blogIndexPath,
  blogPostPath,
  otherLanguage,
  pairBlogPosts,
  summarizeMarkdown,
  toPlainMarkdown,
  type BlogEntryInput,
} from './blog';
import type { Article } from './schemas';

function createArticle(id: string, language: 'en' | 'nl'): Article {
  return {
    id,
    title: `Title of ${id}`,
    isTitleConfirmed: true,
    url: `https://example.org/${id}`,
    language,
    publisher: 'Example',
    coAuthors: [],
    todos: [],
  };
}

function createEntry(id: string, isOriginal: boolean): BlogEntryInput {
  return { id, data: { title: id, isOriginal } };
}

describe('pairBlogPosts', () => {
  const articles = [createArticle('dutch-post', 'nl'), createArticle('external-only', 'en')];

  it('pairs both languages and skips articles without a copy', () => {
    const posts = pairBlogPosts(articles, [
      createEntry('dutch-post/nl', true),
      createEntry('dutch-post/en', false),
    ]);
    expect(posts).toHaveLength(1);
    expect(posts[0]?.slug).toBe('dutch-post');
    expect(posts[0]?.versions.nl.isOriginal).toBe(true);
    expect(posts[0]?.versions.en.entryId).toBe('dutch-post/en');
  });

  it('rejects a copy without an article', () => {
    expect(() =>
      pairBlogPosts(articles, [createEntry('unknown/nl', true), createEntry('unknown/en', false)]),
    ).toThrow(/no entry with that id/);
  });

  it('rejects a post with one language missing', () => {
    expect(() => pairBlogPosts(articles, [createEntry('dutch-post/nl', true)])).toThrow(
      /has no en\.md/,
    );
  });

  it('rejects an original in a language the article was not written in', () => {
    expect(() =>
      pairBlogPosts(articles, [
        createEntry('dutch-post/nl', false),
        createEntry('dutch-post/en', true),
      ]),
    ).toThrow(/isOriginal must be (true|false)/);
  });

  it('rejects files outside the <id>/<language>.md layout', () => {
    expect(() => pairBlogPosts(articles, [createEntry('dutch-post/de', true)])).toThrow(
      /must be src\/content\/blog/,
    );
  });
});

describe('blog paths', () => {
  it('puts English at /blog/ and Dutch at /nl/blog/', () => {
    expect(blogPostPath('a-post', 'en')).toBe('/blog/a-post/');
    expect(blogPostPath('a-post', 'nl')).toBe('/nl/blog/a-post/');
    expect(blogIndexPath('nl')).toBe('/nl/blog/');
    expect(otherLanguage('nl')).toBe('en');
  });
});

describe('toPlainMarkdown', () => {
  it('replaces images with their alt text and drops images without one', () => {
    expect(toPlainMarkdown('Before\n\n![A diagram](./x.svg)\n\n![](./y.png)\n\nAfter')).toBe(
      'Before\n\n[Image: A diagram]\n\nAfter',
    );
  });
});

describe('summarizeMarkdown', () => {
  it('drops images and Markdown syntax, keeping link text', () => {
    const body =
      '![](./a.png)\n\n### Launching *Apiwatch*\n\nSee [the site](https://x.y) for `more`.';
    expect(summarizeMarkdown(body)).toBe('Launching Apiwatch. See the site for more.');
  });

  it('cuts long text on a word boundary with an ellipsis', () => {
    const summary = summarizeMarkdown('word '.repeat(100), 30);
    expect(summary.length).toBeLessThanOrEqual(30);
    expect(summary).toMatch(/^word( word)*…$/);
  });

  it('stops at the first heading after some text', () => {
    const body = '### Lead heading\n\nIntro text.\n\n## Next section\n\nMore.';
    expect(summarizeMarkdown(body)).toBe('Lead heading. Intro text.');
  });

  it('leaves struck-through text out', () => {
    expect(summarizeMarkdown('Not ~~almost~~ even a year.')).toBe('Not even a year.');
  });
});
