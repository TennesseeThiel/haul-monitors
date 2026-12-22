/**
 * Respects a visitor's "reduce motion" setting. Opening the site with ?motion=on
 * turns the animation on for that tab, which is handy for previewing it.
 */
export function motionOk() {
  if (typeof window === 'undefined') return false;
  try {
    if (new URLSearchParams(location.search).get('motion') === 'on') sessionStorage.setItem('motion', 'on');
    if (sessionStorage.getItem('motion') === 'on') return true;
  } catch {
    // Storage can be blocked. Fall through to the system setting.
  }
  return !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Scroll with a steady ease. Any wheel, touch or key from the visitor takes over. */
export function glideTo(el: HTMLElement, ms = 750) {
  const from = scrollY;
  const to = Math.min(from + el.getBoundingClientRect().top, document.documentElement.scrollHeight - innerHeight);
  if (!motionOk()) return scrollTo({ top: to, behavior: 'instant' });
  const stop = new AbortController();
  for (const type of ['wheel', 'touchstart', 'keydown']) addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true });
  const start = performance.now();
  requestAnimationFrame(function frame(now) {
    if (stop.signal.aborted) return;
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    scrollTo({ top: from + (to - from) * (1 - (1 - t) ** 4), behavior: 'instant' });
    if (t < 1) requestAnimationFrame(frame);
    else stop.abort();
  });
}
