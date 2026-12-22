import { env } from 'cloudflare:workers';

// Becomes about 1.8 MB of text, under the database's 2 MB limit for a row. Divisible by 3, so pieces join cleanly.
const PIECE = 1_350_000;

/** Customer photos live in their own database, so they can never fill up the one that holds the jobs. */
export async function savePhoto(key: string, type: string, photo: File) {
  const bytes = new Uint8Array(await photo.arrayBuffer());
  const save = env.PHOTOS.prepare('INSERT INTO photos (key, part, type, data) VALUES (?, ?, ?, ?)');
  try {
    for (let at = 0, part = 0; at < bytes.length; at += PIECE, part++)
      await save.bind(key, part, type, bytes.subarray(at, at + PIECE).toBase64()).run();
  } catch (problem) {
    // Never leave half a photo behind.
    await env.PHOTOS.prepare('DELETE FROM photos WHERE key = ?').bind(key).run().catch(() => undefined);
    throw problem;
  }
}

export async function loadPhoto(key: string) {
  const { results } = await env.PHOTOS.prepare('SELECT type, data FROM photos WHERE key = ? ORDER BY part').bind(key).all<{ type: string; data: string }>();
  if (!results[0]) return null;
  return { type: results[0].type, body: new Blob(results.map((row) => Uint8Array.fromBase64(row.data))) };
}
