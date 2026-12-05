import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/paths';

// Every crawler is welcome, AI crawlers included; the sitemap lists what to index.
export const GET: APIRoute = () => {
  const sitemap = absoluteUrl('/sitemap.xml');
  return new Response(`User-agent: *\nAllow: /\n${sitemap ? `\nSitemap: ${sitemap}\n` : ''}`);
};
