import type { APIRoute } from 'astro';

// Vercel only sends known routes to the server, so /en/* needs a route of its own.
// The middleware rewrites real English pages before this runs; anything else is not found.
export const prerender = false;
export const ALL: APIRoute = () => new Response('Not found', { status: 404 });