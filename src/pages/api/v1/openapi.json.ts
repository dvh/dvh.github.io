import type { APIRoute } from 'astro';
import { API_BASE_PATH, buildOpenApiDocument } from '../../../lib/api';
import { bestUrl } from '../../../lib/paths';

/** The OpenAPI description; every copy of it uses this handler. */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildOpenApiDocument(bestUrl(API_BASE_PATH)), null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
