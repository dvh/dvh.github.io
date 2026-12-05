import { getCollection, getEntry } from 'astro:content';
import {
  blogPostPath,
  pairBlogPosts,
  toPlainMarkdown,
  type BlogLanguage,
  type BlogPost,
} from './blog';
import { articles } from './data';
import type { LlmsBlogPost } from './llms';

/** All blog posts with both language versions, newest first. Astro-only (astro:content). */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const entries = await getCollection('blog');
  return pairBlogPosts(articles, entries);
}

/** getStaticPaths for the post pages of one language. */
export async function getBlogPostPaths(
  language: BlogLanguage,
): Promise<{ params: { slug: string }; props: { post: BlogPost; language: BlogLanguage } }[]> {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ params: { slug: post.slug }, props: { post, language } }));
}

/** English versions of all posts, as plain Markdown for llms.txt and llms-full.txt. */
export async function getLlmsBlogPosts(): Promise<LlmsBlogPost[]> {
  const posts = await getBlogPosts();
  return Promise.all(
    posts.map(async (post) => {
      const version = post.versions.en;
      const entry = await getEntry('blog', version.entryId);
      return {
        slug: post.slug,
        title: version.title,
        isOriginal: version.isOriginal,
        path: blogPostPath(post.slug, 'en'),
        body: toPlainMarkdown(entry?.body ?? ''),
      };
    }),
  );
}
