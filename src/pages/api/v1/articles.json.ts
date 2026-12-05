import type { APIRoute } from 'astro';
import { toArticleResource } from '../../../lib/api';
import { articles } from '../../../lib/data';

export const GET: APIRoute = () => Response.json(articles.map(toArticleResource));
