import { business } from '../data/business';
import { TIME_ZONE, dayLabel, isDay, isSlot, slotLabel } from '../data/schedule';

export type Lead = {
  id: string; created_at: string; status: 'new' | 'booked' | 'done' | 'closed';
  name: string; phone: string; zip: string; day: string; slot: string;
  notes: string; items: string; estimate: string; photo_keys: string;
  via: 'form' | 'phone'; source: string; campaign: string; ad: string; keyword: string;
  click_id: string; landing: string; paid: number | null; done_at: string | null;
};

export const prettyPhone = (digits: string) => `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
export const when = (lead: Pick<Lead, 'day' | 'slot'>) => `${dayLabel(lead.day)}, ${slotLabel(lead.slot)}`;

/** Opens the phone's own texting app with the message already written. */
export function textLink(lead: Lead) {
  const first = lead.name.split(/\s+/)[0];
  const time = isDay(lead.day)
    ? ` We can come ${dayLabel(lead.day)}${isSlot(lead.slot) ? `, ${slotLabel(lead.slot)}` : ''}. Does that work?`
    : ' What day works for you?';
  const message = `Hi ${first}, this is ${business.name} about your pickup.${time} What's the address?`;
  return `sms:+1${lead.phone}?&body=${encodeURIComponent(message)}`;
}

export function calendarLink(lead: Lead) {
  if (!isDay(lead.day)) return null;
  const date = lead.day.replaceAll('-', '');
  const [from, to] = isSlot(lead.slot) ? lead.slot.split('-') : ['08', '18'];
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Haul: ${lead.name}`,
    dates: `${date}T${from}0000/${date}T${to}0000`,
    ctz: TIME_ZONE,
    location: lead.zip,
    details: [prettyPhone(lead.phone), lead.items, lead.estimate, lead.notes].filter(Boolean).join('\n'),
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
