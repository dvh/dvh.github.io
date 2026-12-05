import type { APIRoute } from 'astro';
import { buildOpenApiDocument } from '../lib/api';

// Agents tend to look for the OpenAPI description at the root. A copy, not a
// redirect: a static redirect would answer with an HTML page.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildOpenApiDocument('./api'), null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
