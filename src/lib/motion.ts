/**
 * Scroll with a steady ease. Any wheel, touch or key from the visitor takes over.
 * The truck plays for everyone, but a whole page sliding past can make people sick,
 * so visitors who asked their device for less motion get a straight jump instead.
 */
export function glideTo(el: HTMLElement, ms = 750) {
  const from = scrollY;
  const to = Math.min(from + el.getBoundingClientRect().top, document.documentElement.scrollHeight - innerHeight);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return scrollTo({ top: to, behavior: 'instant' });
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
