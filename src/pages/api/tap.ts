import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { readSource } from '../../lib/source';
import { visitorKey } from '../../lib/visitor';

export const prerender = false;

const MAX_BYTES = 8000;
const done = (status = 204) => new Response(null, { status });

/** A visitor tapped our phone number. */
export const POST: APIRoute = async ({ request, url }) => {
  if (request.headers.get('origin') !== url.origin) return done(403);
  const { success } = await env.TAP_LIMIT.limit({ key: visitorKey(request) });
  if (!success) return done(429);
  if (Number(request.headers.get('content-length') ?? MAX_BYTES + 1) > MAX_BYTES) return done(413);

  let page = '';
  let raw = '';
  try {
    const body = (await request.json()) as { page?: unknown; source?: unknown };
    if (typeof body.page === 'string') page = body.page.slice(0, 100);
    if (typeof body.source === 'string') raw = body.source;
  } catch {
    return done(400);
  }
  if (!page.startsWith('/')) return done(400);

  const from = readSource(raw);
  await env.LEADS.prepare(
    'INSERT INTO taps (id, page, source, campaign, ad, keyword, click_id, landing) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
  ).bind(crypto.randomUUID(), page, from.source, from.campaign, from.ad, from.keyword, from.click_id, from.landing).run();
  return done();
};
