import type { APIRoute } from 'astro';
import { getLlmsBlogPosts } from '../lib/blog-content';
import { articles, copy, profile, references, talks } from '../lib/data';
import { buildLlmsFullTxt } from '../lib/llms';
import { bestUrl } from '../lib/paths';

export const GET: APIRoute = async () =>
  new Response(
    buildLlmsFullTxt({
      profile,
      copy,
      talks,
      articles,
      references,
      blogPosts: await getLlmsBlogPosts(),
      resolveUrl: bestUrl,
    }),
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    },
  );
