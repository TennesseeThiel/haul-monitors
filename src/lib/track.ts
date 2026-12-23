import { googleAds } from '../data/ads';
import { CLICK_IDS, isPaid } from './source';

/** Runs in the visitor's browser. Nothing here may ever get in the way of a call or a quote. */
type Seen = Record<string, string | number>;
type Gtag = (...args: unknown[]) => void;

const SEEN = 'hm-source';
const TAPPED = 'hm-tap';
const UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
// Google accepts a finished job for up to 90 days after the click.
const KEEP_MS = 90 * 24 * 60 * 60 * 1000;
const SAME_TAP_MS = 30 * 60 * 1000;

// Private browsing can block storage. Then we only know about the page they are on.
let here: Seen | null = null;
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* fine */ } };

/** Set by the crew page, so our own visits don't count as customers. */
const isCrew = () => read('hm-crew') === '1';

function saved(): Seen | null {
  if (here) return here;
  try {
    const seen = JSON.parse(read(SEEN) ?? 'null') as Seen | null;
    return seen && Date.now() - Number(seen.at) < KEEP_MS ? seen : null;
  } catch { return null; }
}

const fromAd = (seen: Seen | null) => !!seen && (['gclid', 'gbraid', 'wbraid', 'msclkid'].some((id) => seen[id]) || isPaid(String(seen.utm_medium ?? '')));

/** Remembers how they got here. An ad click is kept until a newer ad click, or for 90 days. */
export function rememberSource() {
  const params = new URLSearchParams(location.search);
  const now: Seen = {};
  for (const key of [...CLICK_IDS, ...UTMS]) {
    const value = params.get(key);
    if (value) now[key] = value.slice(0, 500);
  }
  try {
    const from = new URL(document.referrer);
    if (from.hostname !== location.hostname) now.referrer = from.hostname;
  } catch { /* No referrer. */ }

  const before = saved();
  if (before && (!Object.keys(now).length || (fromAd(before) && !fromAd(now)))) return;
  here = { ...now, landing: location.pathname, at: Date.now() };
  write(SEEN, JSON.stringify(here));
}

export const sourceForForm = () => JSON.stringify(saved() ?? {});

function tellGoogle(label: string) {
  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  if (gtag && googleAds.id && label && !isCrew()) gtag('event', 'conversion', { send_to: `${googleAds.id}/${label}` });
}
export const quoteSent = () => tellGoogle(googleAds.quote);

/** Counts a tap on our phone number, once per visitor per half hour. The call itself goes ahead either way. */
export function watchCalls() {
  addEventListener('click', (event) => {
    if (!event.isTrusted || !(event.target as Element).closest?.('a[href^="tel:"]') || isCrew()) return;
    if (Date.now() - Number(read(TAPPED) ?? 0) < SAME_TAP_MS) return;
    write(TAPPED, String(Date.now()));
    navigator.sendBeacon?.('/api/tap', JSON.stringify({ page: location.pathname, source: sourceForForm() }));
    tellGoogle(googleAds.call);
  });
}
