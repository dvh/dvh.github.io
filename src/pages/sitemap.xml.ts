import type { APIRoute } from 'astro';
import { blogPostPath } from '../lib/blog';
import { getBlogPosts } from '../lib/blog-content';
import { LANGUAGES, localizedPath } from '../lib/i18n';
import { absoluteUrl } from '../lib/paths';
import { buildSitemapXml, type SitemapEntry } from '../lib/sitemap';

/** Pages that exist in every language. */
const TRANSLATED_PATHS = ['/', '/work/', '/blog/'];

export const GET: APIRoute = async () => {
  const translatedEntries = TRANSLATED_PATHS.flatMap((path) => {
    const alternates = LANGUAGES.flatMap((language) => {
      const url = absoluteUrl(localizedPath(path, language));
      return url ? [{ language, url }] : [];
    });
    return alternates.map((alternate): SitemapEntry => ({ url: alternate.url, alternates }));
  });
  // Only the AI translations: the author's own text is canonical at its publisher.
  const posts = await getBlogPosts();
  const postEntries = posts.flatMap((post) =>
    LANGUAGES.flatMap((language): SitemapEntry[] => {
      if (post.versions[language].isOriginal) return [];
      const url = absoluteUrl(blogPostPath(post.slug, language));
      return url ? [{ url }] : [];
    }),
  );
  return new Response(buildSitemapXml([...translatedEntries, ...postEntries]), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
