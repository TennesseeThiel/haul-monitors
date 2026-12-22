import type { APIRoute } from 'astro';
import { isCrew } from '../../../lib/crew-auth';
import { loadPhoto } from '../../../lib/photos';

export const prerender = false;

export const GET: APIRoute = async ({ params, cookies }) => {
  if (!(await isCrew(cookies))) return new Response('Not found', { status: 404 });
  const photo = await loadPhoto(params.key ?? '');
  if (!photo) return new Response('Not found', { status: 404 });
  return new Response(photo.body, {
    headers: {
      'Content-Type': photo.type,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store',
    },
  });
};
