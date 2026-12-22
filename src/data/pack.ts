import { BED, itemById, type ItemId } from './pricing';

const CELL = 0.5;
const NX = BED.length / CELL;
const NZ = BED.width / CELL;
const MAX_HEIGHT = 7;

export type Placed = { id: ItemId; x: number; y: number; z: number; turned: boolean } | null;

/** Stack items into the real bed footprint. null means it needs another load. */
export function pack(load: ItemId[]): Placed[] {
  const heights = new Float32Array(NX * NZ);
  return load.map((id) => {
    const [l, w, h] = itemById[id].size;
    let best: { score: number; cx: number; cz: number; y: number; nx: number; nz: number; turned: boolean } | null = null;
    for (const turned of [false, true]) {
      const nx = Math.ceil((turned ? w : l) / CELL);
      const nz = Math.ceil((turned ? l : w) / CELL);
      for (let cx = 0; cx + nx <= NX; cx++) {
        for (let cz = 0; cz + nz <= NZ; cz++) {
          let top = 0;
          let sum = 0;
          for (let i = cx; i < cx + nx; i++)
            for (let j = cz; j < cz + nz; j++) {
              const v = heights[i * NZ + j]!;
              top = Math.max(top, v);
              sum += v;
            }
          if (top + h > MAX_HEIGHT) continue;
          const gap = top - sum / (nx * nz);
          // Low first, then well supported, then toward the cab and the far wall.
          const score = (top + h) * 4 + top * 6 + gap * 8 + (NX - cx - nx) * 0.12 + cz * 0.1;
          if (!best || score < best.score) best = { score, cx, cz, y: top, nx, nz, turned };
        }
      }
    }
    if (!best) return null;
    for (let i = best.cx; i < best.cx + best.nx; i++)
      for (let j = best.cz; j < best.cz + best.nz; j++) heights[i * NZ + j] = best.y + h;
    return {
      id,
      turned: best.turned,
      x: (best.cx + best.nx / 2) * CELL - BED.length / 2,
      y: best.y,
      z: (best.cz + best.nz / 2) * CELL - BED.width / 2,
    };
  });
}
