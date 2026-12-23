import { useEffect, useMemo, useRef, useState, type MouseEvent, type SubmitEvent } from 'react';
import { business } from '../data/business';
import { pack } from '../data/pack';
import { DAYS_AHEAD, dayLabel, phoenixDay, slots } from '../data/schedule';
import { MAX_ITEMS, estimate, itemById, items, summarize, tiers, type ItemId } from '../data/pricing';
import { glideTo } from '../lib/motion';
import { usPhone } from '../lib/phone';
import { quoteSent, sourceForForm } from '../lib/track';
import type { TruckScene } from './truck-scene';

const MAX_PHOTOS = 6;

type Props = {
  heading?: string;
  accent?: string;
  intro?: string;
  /** For estate and hoarding work, where a cartoon truck would be the wrong tone. */
  quiet?: boolean;
};

/** Phone photos are huge. Shrink them so the form sends quickly on cell data. */
async function shrink(file: File): Promise<File> {
  try {
    const image = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.82));
    return blob ? new File([blob], 'photo.jpg', { type: 'image/jpeg' }) : file;
  } catch {
    return file;
  }
}

export default function Quote({ heading = 'Junk removal in Tempe.', accent, intro = 'Tap what you need gone.', quiet = false }: Props) {
  const [days, setDays] = useState<string[]>([]);
  const [load, setLoad] = useState<ItemId[]>([]);
  const [photos, setPhotos] = useState<File[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const [said, setSaid] = useState('');
  const [photoNote, setPhotoNote] = useState('');
  const [sceneState, setSceneState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const home = useRef<HTMLDivElement>(null);
  const lot = useRef<HTMLDivElement>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  /** Number of the drive-off that is playing, or 0. */
  const rolling = useRef(0);
  const runs = useRef(0);
  const scene = useRef<TruckScene | null>(null);

  const placed = useMemo(() => pack(load), [load]);
  const overflow = placed.some((p) => !p);
  const { index, tier } = estimate(load);
  const empty = load.length === 0;

  const latest = useRef(placed);
  latest.current = placed;

  // Filled in on the visitor's device, because the page itself is built ahead of time.
  useEffect(() => setDays(Array.from({ length: DAYS_AHEAD }, (_, i) => phoenixDay(i + 1))), []);

  useEffect(() => {
    if (quiet) return;
    let cancelled = false;
    import('./truck-scene')
      .then(({ createTruckScene }) => (cancelled ? null : createTruckScene(home.current!, lot.current!)))
      .then((made) => {
        if (!made) return;
        if (cancelled) return made.dispose();
        scene.current = made;
        made.setLoad(latest.current);
        setSceneState('ready');
      })
      .catch(() => !cancelled && setSceneState('failed'));
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [quiet]);

  useEffect(() => scene.current?.setLoad(placed), [placed]);

  /** Asking for more after a request went out needs a fresh form, not the old "Got it". */
  const reopen = () => setStatus((now) => (now === 'sent' ? 'idle' : now));

  const add = (id: ItemId) => {
    reopen();
    setLoad((now) => (now.length < MAX_ITEMS ? [...now, id] : now));
    if (load.length >= MAX_ITEMS) return setSaid(`That's the most we can show. Tell us about the rest in the notes.`);
    const next = [...load, id];
    setSaid(`${next.filter((i) => i === id).length} ${itemById[id].name} in the truck. ${estimate(next).tier.price}`);
  };
  const remove = (id: ItemId) => {
    const at = load.lastIndexOf(id);
    if (at < 0) return;
    reopen();
    const next = load.filter((_, i) => i !== at);
    setLoad(next);
    setSaid(`Removed one ${itemById[id].name}. ${next.length ? estimate(next).tier.price : 'The truck is empty.'}`);
    // The minus button goes away with the last one, so hand focus to its neighbor.
    if (!next.includes(id)) document.querySelector<HTMLElement>(`[data-item="${id}"]`)?.focus();
  };
  const clear = () => {
    reopen();
    setLoad([]);
    setSaid('The truck is empty.');
    document.querySelector<HTMLElement>('[data-item]')?.focus();
  };

  const choosePhotos = (files: FileList | null | undefined) => {
    const picked = [...(files ?? [])];
    setPhotos(picked.slice(0, MAX_PHOTOS));
    setPhotoNote(picked.length > MAX_PHOTOS ? `We kept the first ${MAX_PHOTOS}.` : '');
  };

  // Keep photos chosen before this script finished loading.
  useEffect(() => choosePhotos(photoInput.current?.files), []);

  // Replay taps made before this script finished loading.
  useEffect(() => {
    const early = window as Window & { __taps?: string[] };
    const taps = (early.__taps ?? []).filter((id): id is ItemId => Object.hasOwn(itemById, id));
    early.__taps = undefined;
    if (taps.length && !quiet) setLoad(taps.slice(0, MAX_ITEMS));
  }, [quiet]);

  // The tall form just collapsed, so bring the confirmation to the visitor.
  useEffect(() => {
    if (status !== 'sent') return;
    const title = document.getElementById('request-title');
    title?.focus({ preventScroll: true });
    document.getElementById('request')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    const timer = setTimeout(() => scene.current?.wave(), 700);
    return () => clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!error) return;
    const field = error.field && document.querySelector<HTMLElement>(`form [name="${error.field}"]`);
    // Already in that field, so focusing it again would say nothing to a screen reader.
    if (field && field === document.activeElement) setSaid(error.text);
    (field || document.getElementById('form-error'))?.focus();
  }, [error]);

  /** The truck drives off with the load, then turns up beside the form. */
  async function getHauled(event: MouseEvent<HTMLAnchorElement>) {
    reopen();
    const truck = scene.current;
    const plainClick = !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0;
    if (!truck || !plainClick) return;
    event.preventDefault();
    const arrive = () => {
      if (location.hash !== '#request') history.pushState(null, '', '#request');
      glideTo(document.getElementById('request')!);
      document.getElementById('request-title')?.focus({ preventScroll: true });
    };
    // A second click means they'd rather skip the show.
    if (rolling.current) {
      rolling.current = 0;
      return arrive();
    }
    const run = (runs.current += 1);
    rolling.current = run;
    await Promise.race([truck.go(), new Promise((done) => setTimeout(done, 1600))]);
    if (rolling.current !== run) return;
    rolling.current = 0;
    arrive();
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(event.currentTarget);
    setSaid('');
    if (!usPhone(String(data.get('phone')))) return setError({ text: 'Please enter a 10-digit phone number.', field: 'phone' });
    setError(null);
    setStatus('sending');
    data.set('items', JSON.stringify(load));
    data.set('source', sourceForForm());
    data.delete('photos');
    for (const photo of await Promise.all(photos.map(shrink))) data.append('photos', photo);
    try {
      const response = await fetch('/api/quote', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const result = (await response.json().catch(() => ({}))) as { error?: string; field?: string };
      if (response.ok) {
        choosePhotos(null);
        // 201 means a real request was saved, not a bot being humored.
        if (response.status === 201) quoteSent();
        return setStatus('sent');
      }
      setStatus('idle');
      setError({ text: result.error || `That didn't send. Try again, or call us at ${business.phone}.`, field: result.field });
    } catch {
      setStatus('idle');
      setError({ text: `That didn't send. Check your connection and try again, or call us at ${business.phone}.` });
    }
  }

  // The message sits inside the field's label, so it is on screen and read out when the field gets focus.
  const bad = (field: string) => (error?.field === field ? { 'aria-invalid': true } : {});
  const why = (field: string) => error?.field === field && <span className="error">{error.text}</span>;
  const besideField = ['name', 'phone', 'zip', 'day', 'slot'].includes(error?.field ?? '');

  return (
    <>
      <p className="hidden-text" role="status">{said}</p>
      <section className={quiet ? 'hero quiet' : 'hero'} aria-labelledby="headline">
        <div className="hero-copy">
          <h1 id="headline">
            {heading} {accent && <span>{accent}</span>}
          </h1>
          <p>{intro}</p>
          {quiet && (
            <p className="quiet-actions">
              <a className="button" href="#request" onClick={reopen}>Ask for a quote</a>
              <a href={`tel:${business.tel}`}>Or call {business.phone}</a>
            </p>
          )}
        </div>

        {!quiet && <>
        <div className="stage" data-state={sceneState}>
          <div className="slot" ref={home} role="img" aria-label={empty ? 'An empty Haul Monitors truck' : `The truck loaded with ${summarize(load)}`} />
          {sceneState === 'failed' && <img src="/favicon.svg" alt="" className="stage-fallback" />}
        </div>

        <div className="picker">
          <ul className="items">
            {items.map((item) => {
              const count = load.filter((id) => id === item.id).length;
              return (
                <li key={item.id} data-on={count > 0 || undefined}>
                  <button type="button" onClick={() => add(item.id)} data-item={item.id} aria-label={count ? `Add ${item.name}, ${count} in the truck` : `Add ${item.name}`}>
                    {item.name}
                    {count > 0 && <b>{count}</b>}
                  </button>
                  {count > 0 && (
                    <button type="button" className="minus" onClick={() => remove(item.id)} aria-label={`Remove one ${item.name}`}>
                      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" /></svg>
                    </button>
                  )}
                </li>
              );
            })}
            {!empty && (
              <li className="clear"><button type="button" onClick={clear}>Empty the truck</button></li>
            )}
          </ul>

          <noscript><p className="noscript">The price tool needs JavaScript. Call <a href={`tel:${business.tel}`}>{business.phone}</a> and we’ll price it with you.</p></noscript>

          <div className="price">
            <ol className="tiers" aria-hidden="true">
              {tiers.map((t, i) => (
                <li key={t.id} data-on={(!empty && i <= index) || undefined}>{t.name}</li>
              ))}
            </ol>
            <div className="price-row">
              <p>
                <strong>{empty ? 'From $100' : tier.price}</strong>
                <span>
                  {empty
                    ? 'Your truck is empty.'
                    : overflow
                      ? 'May take two loads. We’ll confirm.'
                      : 'Confirmed in person.'}
                </span>
              </p>
              <a className="button" href="#request" onClick={getHauled}>{empty ? 'Get a quote' : 'Get this hauled'}</a>
            </div>
          </div>
        </div>
        </>}
      </section>

      <section id="request" className={status === 'sent' ? 'request is-sent' : 'request'} aria-labelledby="request-title">
        {!quiet && <div className="slot lot" ref={lot} data-state={sceneState} aria-hidden="true" />}
        {status === 'sent' ? (
          <div className="sent">
            <h2 id="request-title" tabIndex={-1}>Got it. We’ll text you to confirm.</h2>
            <p>Need it gone today? Call <a href={`tel:${business.tel}`}>{business.phone}</a>.</p>
          </div>
        ) : (
          <>
            <div className="request-copy">
              <h2 id="request-title" tabIndex={-1}>{quiet ? 'Tell us what you need.' : 'Pick a time.'}</h2>
              {empty ? (
                <p>Add photos or a quick description and we’ll text you a price range. The crew confirms the final price in person.</p>
              ) : (
                <p><strong>{tier.price}</strong> for {summarize(load)}.</p>
              )}
              <p>We’ll text you to confirm the day. Nothing is booked until you hear from us.</p>
              <p>Need it today, or rather talk? <a href={`tel:${business.tel}`}>{business.phone}</a></p>
            </div>
            <form method="post" action="/api/quote" encType="multipart/form-data" onSubmit={submit}>
              <label>Name<input name="name" {...bad('name')} autoComplete="name" required maxLength={80} />{why('name')}</label>
              <label>Phone<input name="phone" {...bad('phone')} type="tel" autoComplete="tel" required maxLength={30} />{why('phone')}</label>
              <label>ZIP code<input name="zip" {...bad('zip')} inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" title="5-digit ZIP code" required maxLength={5} />{why('zip')}</label>
              <label>Best day<select name="day" {...bad('day')}>
                <option value="">I’m flexible</option>
                {days.map((d) => <option key={d} value={d}>{dayLabel(d)}</option>)}
              </select>{why('day')}</label>
              <label className="wide">Arrival window<select name="slot" {...bad('slot')}>
                <option value="">Any time</option>
                {slots.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>{why('slot')}</label>
              <noscript className="wide">Tell us your best day in the notes below.</noscript>
              <label className="wide">Anything we should know? (optional)<textarea name="notes" rows={3} maxLength={1500} placeholder="Stairs, gate codes, odd items" /></label>
              <label className="wide file">
                {photos.length ? `${photos.length} photo${photos.length > 1 ? 's' : ''} added. Tap to change. ${photoNote}` : `Add photos (optional, up to ${MAX_PHOTOS})`}
                <input name="photos" type="file" accept="image/*" multiple ref={photoInput} onChange={(e) => choosePhotos(e.target.files)} />
              </label>
              <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              {error && !besideField && <p className="error wide" id="form-error" role="alert" tabIndex={-1}>{error.text}</p>}
              <button className="button wide" aria-disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send it to the crew'}</button>
            </form>
          </>
        )}
      </section>
    </>
  );
}
