/** Pickup windows offered on the site. Arizona never changes its clocks. */
export const TIME_ZONE = 'America/Phoenix';
export const DAYS_AHEAD = 21;

export const slots = [
  { id: '08-10', label: '8 to 10 AM' },
  { id: '10-12', label: '10 AM to noon' },
  { id: '12-14', label: 'Noon to 2 PM' },
  { id: '14-16', label: '2 to 4 PM' },
  { id: '16-18', label: '4 to 6 PM' },
] as const;

export const slotLabel = (id: string) => slots.find((s) => s.id === id)?.label ?? 'any time';

/** "2026-12-22", offset in days from today in Arizona. */
export function phoenixDay(offset = 0, now = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(now);
  const date = new Date(`${today}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function dayLabel(day: string) {
  if (!isDay(day)) return 'Flexible day';
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' }).format(
    new Date(`${day}T12:00:00Z`),
  );
}

/** True only for a real calendar date, so 2026-02-31 fails. */
export function isDay(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(`${day}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === day;
}

export const canRequest = (day: string) => isDay(day) && day > phoenixDay(0) && day <= phoenixDay(DAYS_AHEAD);
export const isSlot = (id: string) => slots.some((s) => s.id === id);
