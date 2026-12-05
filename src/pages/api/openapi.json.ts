import type { APIRoute } from 'astro';
import { buildOpenApiDocument } from '../../lib/api';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildOpenApiDocument(), null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
