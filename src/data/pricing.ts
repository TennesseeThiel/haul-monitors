/**
 * Prices are the published Haul Monitors tiers, by square feet of truck floor.
 * `floor` is OUR ESTIMATE of the floor space each item uses once loaded.
 * To change what an item costs, change its `floor` number.
 */
/** Feet. Only used to draw the truck; it never changes a price. The width is a guess from photos. */
export const BED = { length: 10, width: 7 };

export const tiers = [
  { id: 'small', name: 'Small', upTo: 15, price: '$100 to $125' },
  { id: 'medium', name: 'Medium', upTo: 40, price: '$175 to $275' },
  { id: 'large', name: 'Large', upTo: 70, price: '$350 to $450' },
  { id: 'xl', name: 'X-Large', upTo: Infinity, price: '$550 and up' },
] as const;

/** size = loaded length, width, height in feet */
export const items = [
  { id: 'couch', name: 'Couch', floor: 15, size: [7, 3, 2.8] },
  { id: 'mattress', name: 'Mattress', floor: 8, size: [6.5, 1, 4.6] },
  { id: 'fridge', name: 'Fridge', floor: 9, size: [2.5, 2.5, 5.5] },
  { id: 'washer', name: 'Washer or dryer', floor: 6, size: [2.5, 2.5, 3.2] },
  { id: 'dresser', name: 'Dresser', floor: 8, size: [4.5, 1.5, 3] },
  { id: 'desk', name: 'Desk or table', floor: 10, size: [4.5, 2.5, 2.5] },
  { id: 'tv', name: 'TV', floor: 3, size: [4, 1, 2.5] },
  { id: 'box', name: 'Box', floor: 2, size: [2, 1.5, 1.5] },
  { id: 'bag', name: 'Trash bag', floor: 2, size: [2, 2, 1.8] },
  { id: 'yard', name: 'Yard waste pile', floor: 12, size: [4, 4, 2] },
] as const;

export type ItemId = (typeof items)[number]['id'];
export const itemById = Object.fromEntries(items.map((i) => [i.id, i])) as Record<ItemId, (typeof items)[number]>;
export const MAX_ITEMS = 40;

export function estimate(load: ItemId[]) {
  const floor = load.reduce((sum, id) => sum + itemById[id].floor, 0);
  const index = tiers.findIndex((t) => floor <= t.upTo);
  return { floor, index, tier: tiers[index]! };
}

export function summarize(load: ItemId[]) {
  return items
    .map((i) => ({ name: i.name, count: load.filter((id) => id === i.id).length }))
    .filter((i) => i.count)
    .map((i) => `${i.count}\u00a0×\u00a0${i.name.replaceAll(' ', '\u00a0')}`)
    .join(', ');
}
