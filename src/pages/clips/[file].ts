import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

/** Safari only plays a video if the server can send it in pieces, and Cloudflare's own file hosting can't. */
export const GET: APIRoute = async ({ params, request, url }) => {
  if (!/^[a-z0-9-]+\.mp4$/.test(params.file ?? '')) return new Response('Not found', { status: 404 });
  const file = await env.ASSETS.fetch(new URL(`/jobs/${params.file}`, url));
  if (!file.ok || !file.headers.get('Content-Type')?.startsWith('video/')) return new Response('Not found', { status: 404 });

  const headers = new Headers({ 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=604800' });
  const asked = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '');
  if (!asked || (!asked[1] && !asked[2])) {
    const size = file.headers.get('Content-Length');
    if (size) headers.set('Content-Length', size);
    return new Response(file.body, { headers });
  }

  const bytes = await file.arrayBuffer();
  const size = bytes.byteLength;
  // "bytes=-500" means the last 500.
  const start = asked[1] ? Number(asked[1]) : Math.max(0, size - Number(asked[2]));
  const end = asked[1] && asked[2] ? Math.min(Number(asked[2]), size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
};
