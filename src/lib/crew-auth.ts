import type { AstroCookies } from 'astro';
import { env } from 'cloudflare:workers';

const COOKIE = 'crew';
const LASTS_SECONDS = 60 * 60 * 24 * 60;
const encoder = new TextEncoder();

/** Too short to be safe counts as not set up, so the page stays locked. */
export const isSetUp = () => typeof env.CREW_PASSWORD === 'string' && env.CREW_PASSWORD.length >= 12;

async function sign(text: string) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(env.CREW_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(text)));
}
const hex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

/** Compares every byte, so timing gives nothing away. */
function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function isCrew(cookies: AstroCookies) {
  if (!isSetUp()) return false;
  const [expires = '', signature = ''] = (cookies.get(COOKIE)?.value ?? '').split('.');
  if (!/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  return same(signature, hex(await sign(`session:${expires}`)));
}

export async function logIn(password: string, cookies: AstroCookies, secure: boolean) {
  if (!isSetUp()) return false;
  // Signing both sides first makes them the same length to compare.
  const [given, real] = await Promise.all([sign(`password:${password}`), sign(`password:${env.CREW_PASSWORD}`)]);
  if (!same(hex(given), hex(real))) return false;
  const expires = String(Date.now() + LASTS_SECONDS * 1000);
  cookies.set(COOKIE, `${expires}.${hex(await sign(`session:${expires}`))}`, {
    path: '/crew', httpOnly: true, secure, sameSite: 'lax', maxAge: LASTS_SECONDS,
  });
  return true;
}

export const logOut = (cookies: AstroCookies) => cookies.delete(COOKIE, { path: '/crew' });
