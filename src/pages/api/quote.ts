import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { business } from '../../data/business';
import { canRequest, isSlot } from '../../data/schedule';
import { prettyPhone, when } from '../../lib/leads';
import { usPhone } from '../../lib/phone';
import { readSource, sourceLabel } from '../../lib/source';
import { savePhoto } from '../../lib/photos';
import { visitorKey } from '../../lib/visitor';
import { MAX_ITEMS, estimate, itemById, summarize, type ItemId } from '../../data/pricing';

export const prerender = false;

const MAX_PHOTOS = 6;
const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
// The browser shrinks photos first, so real requests are far below this. It keeps memory in check.
const MAX_REQUEST_BYTES = 25 * 1024 * 1024;
const PHOTO_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/heic': 'heic', 'image/heif': 'heif',
};

/** Some browsers don't know the HEIC type and send a generic one, so fall back to the file name. */
function photoType(photo: File): string | undefined {
  if (photo.type && photo.type !== 'application/octet-stream') return Object.hasOwn(PHOTO_TYPES, photo.type) ? photo.type : undefined;
  const ending = photo.name.split('.').pop()?.toLowerCase().replace('jpeg', 'jpg');
  return Object.keys(PHOTO_TYPES).find((type) => PHOTO_TYPES[type] === ending);
}

type Reply = { ok?: true; error?: string; field?: 'name' | 'phone' | 'zip' | 'day' | 'slot' | 'photos' };

/** JSON for our form, or a plain page when the form was sent without JavaScript. */
function replier(request: Request) {
  const wantsJson = request.headers.get('accept')?.includes('application/json');
  return (body: Reply, status = 200) => {
    if (wantsJson) return Response.json(body, { status });
    if (body.ok) return new Response(null, { status: 303, headers: { Location: '/thanks' } });
    // Every message below is our own text, never the visitor's.
    return new Response(
      `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Please check the form</title><body style="font:18px/1.5 Arial;padding:2rem;max-width:34rem"><h1>Almost there</h1><p>${body.error}</p><p>Use your browser's back button to fix it, or call <a href="tel:${business.tel}">${business.phone}</a>.</p></body></html>`,
      { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    );
  };
}

function parseItems(raw: string): ItemId[] | null {
  try {
    const list: unknown = JSON.parse(raw);
    if (!Array.isArray(list) || list.length > MAX_ITEMS) return null;
    return list.every((id) => typeof id === 'string' && Object.hasOwn(itemById, id)) ? (list as ItemId[]) : null;
  } catch {
    return null;
  }
}

export const POST: APIRoute = async ({ request, locals }) => {
  const reply = replier(request);
  const { success } = await env.QUOTE_LIMIT.limit({ key: visitorKey(request) });
  if (!success) return reply({ error: `That's a lot of requests. Wait a minute, or call ${business.phone}.` }, 429);

  if (Number(request.headers.get('content-length') ?? 0) > MAX_REQUEST_BYTES)
    return reply({ error: 'Those photos are too big to send together. Try fewer.', field: 'photos' }, 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply({ error: 'That form could not be read. Please try again.' }, 400);
  }
  const text = (key: string, max: number) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim().slice(0, max) : '';
  };

  // Hidden field that people never see. Bots fill it in, so pretend it worked.
  if (text('website', 200)) return reply({ ok: true });

  const name = text('name', 80);
  const phone = text('phone', 30);
  const zip = text('zip', 5);
  const day = text('day', 10);
  const slot = text('slot', 5);
  const notes = text('notes', 1500);
  const load = parseItems(text('items', 4000) || '[]');
  const digits = usPhone(phone);
  const from = readSource(text('source', 6000));

  if (!name) return reply({ error: 'Please add your name.', field: 'name' }, 400);
  if (!digits) return reply({ error: 'Please enter a 10-digit phone number.', field: 'phone' }, 400);
  if (!/^\d{5}$/.test(zip)) return reply({ error: 'Please enter a 5-digit ZIP code.', field: 'zip' }, 400);
  if (day && !canRequest(day)) return reply({ error: 'Please pick a different day.', field: 'day' }, 400);
  if (slot && !isSlot(slot)) return reply({ error: 'Please pick a different time.', field: 'slot' }, 400);
  if (!load) return reply({ error: 'Something is off with the item list. Refresh and try again.' }, 400);

  const photos = form.getAll('photos').filter((p): p is File => p instanceof File && p.size > 0);
  if (photos.length > MAX_PHOTOS) return reply({ error: `Please send up to ${MAX_PHOTOS} photos.`, field: 'photos' }, 400);
  if (photos.some((p) => !photoType(p))) return reply({ error: 'Photos need to be JPG, PNG, WebP or HEIC.', field: 'photos' }, 400);
  if (photos.some((p) => p.size > MAX_PHOTO_BYTES)) return reply({ error: 'One of those photos is over 10 MB.', field: 'photos' }, 400);

  const id = crypto.randomUUID();
  // Price is worked out here, never taken from the browser.
  const { tier } = estimate(load);
  const price = load.length ? `${tier.name}: ${tier.price}` : 'No items picked';
  const summary = summarize(load) || 'None picked';

  // A photo that won't save must never cost us the job.
  const keys: string[] = [];
  for (const [i, photo] of photos.entries()) {
    const type = photoType(photo)!;
    const key = `${id}/${i + 1}.${PHOTO_TYPES[type]}`;
    try {
      await savePhoto(key, type, photo);
      keys.push(key);
    } catch (problem) {
      console.error('Photo could not be saved', key, problem);
    }
  }

  try {
    await env.LEADS.prepare(
      `INSERT INTO leads (id, name, phone, zip, day, slot, notes, items, estimate, photo_keys, source, campaign, ad, keyword, click_id, landing)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(id, name, digits, zip, day, slot, notes, summary, price, JSON.stringify(keys),
        from.source, from.campaign, from.ad, from.keyword, from.click_id, from.landing)
      .run();
  } catch (problem) {
    console.error('Lead could not be saved', id, problem);
    return reply({ error: `We couldn't save that. Please call us at ${business.phone}.` }, 500);
  }

  // The lead is already saved, so a failed alert must never fail the request.
  const alert = env.ALERTS.send({
    from: { email: 'leads@haul-monitors.com', name: 'Haul Monitors website' },
    to: business.email,
    subject: `New pickup request: ${name.replace(/[\r\n]+/g, ' ')}, ${zip}`,
    text: [
      `${name}, ${prettyPhone(digits)}, ZIP ${zip}`,
      `When: ${when({ day, slot })}`,
      `Haul: ${summary}`,
      `Estimate: ${price}`,
      `Found us: ${[sourceLabel(from.source), from.campaign].filter(Boolean).join(', ')}`,
      notes && `Notes: ${notes}`,
      keys.length > 0 && `Photos: ${keys.length}`,
      keys.length < photos.length && `${photos.length - keys.length} photo(s) didn't save. Ask them to text those to you.`,
      '',
      `Text them back: ${new URL('/crew', request.url).href}`,
    ].filter((line) => line !== false && line !== undefined).join('\n'),
  }).catch((problem: unknown) => console.error('Lead saved but the alert email failed', id, problem));
  locals.cfContext.waitUntil(alert);

  return reply({ ok: true }, 201);
};
