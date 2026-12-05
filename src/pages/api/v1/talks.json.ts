import type { APIRoute } from 'astro';
import { toTalkResource } from '../../../lib/api';
import { talks } from '../../../lib/data';

export const GET: APIRoute = () => Response.json(talks.map(toTalkResource));
