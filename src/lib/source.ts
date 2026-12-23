/** Everything we can name as the reason a customer found us. Saved in the database by its key. */
export const sources = {
  'google-ad': 'Google ad',
  'meta-ad': 'Facebook or Instagram ad',
  'other-ad': 'Other ad',
  'google-profile': 'Google Business Profile or Maps',
  google: 'Google search',
  meta: 'Facebook or Instagram',
  search: 'Other search engine',
  website: 'Another website',
  friend: 'Friend or repeat customer',
  direct: 'Typed the address, or hidden by their browser',
  unknown: 'Don’t know',
} as const;
export type SourceKey = keyof typeof sources;

export const isSource = (key: string): key is SourceKey => Object.hasOwn(sources, key);
export const sourceLabel = (key: string) => (isSource(key) ? sources[key] : 'Before tracking');

export type Source = { source: SourceKey; campaign: string; ad: string; keyword: string; click_id: string; landing: string };

/** The kinds of click ID an ad adds to our address. Only Facebook also adds its own to unpaid links. */
export const CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid'] as const;
const GOOGLE_CLICKS = ['gclid', 'gbraid', 'wbraid'];
export const isPaid = (medium: string) => /^(cpc|ppc|ads?|paid.*)$/i.test(medium);

/** Works out the source from what the visitor's browser remembered. Never trust it: anyone can send anything. */
export function readSource(raw: string): Source {
  let seen: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') seen = parsed as Record<string, unknown>;
  } catch { /* Nothing usable, so it counts as direct. */ }
  const get = (key: string, max = 100) => (typeof seen[key] === 'string' ? seen[key].replace(/\p{Cc}+/gu, ' ').trim().slice(0, max) : '');

  const click = CLICK_IDS.find((id) => get(id));
  return {
    source: name(click, get('utm_source').toLowerCase(), get('utm_medium'), get('referrer').toLowerCase()),
    campaign: get('utm_campaign'),
    ad: get('utm_content'),
    keyword: get('utm_term'),
    click_id: click ? `${click}:${get(click, 500)}` : '',
    landing: get('landing'),
  };
}

function name(click: string | undefined, from: string, medium: string, referrer: string): SourceKey {
  const meta = /^(facebook|fb|instagram|ig|meta|msg|an)$/.test(from);
  if (click && GOOGLE_CLICKS.includes(click)) return 'google-ad';
  if (isPaid(medium)) return from === 'google' ? 'google-ad' : meta ? 'meta-ad' : 'other-ad';
  if (click === 'msclkid') return 'other-ad';
  if (from === 'google' && medium === 'profile') return 'google-profile';
  if (meta || click === 'fbclid' || /(^|\.)(facebook|instagram)\.com$/.test(referrer)) return 'meta';
  if (/(^|\.)google\.[a-z.]+$/.test(referrer) || referrer === 'com.google.android.googlequicksearchbox') return 'google';
  if (/(^|\.)(bing|duckduckgo|yahoo|ecosia|brave)\.[a-z.]+$/.test(referrer)) return 'search';
  return referrer || from ? 'website' : 'direct';
}
