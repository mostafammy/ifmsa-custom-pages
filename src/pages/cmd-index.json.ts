import type { APIRoute } from 'astro';
import { buildCommandIndex } from '../utils/command-index';

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(buildCommandIndex()), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
