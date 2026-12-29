// Test support: where Entities, their labels and Links land, for checking that an Arrangement draws nothing on top
// of anything else (arrangements.test.ts for the Suryadeep case, authored.test.ts for the authored ones).
import { entityById } from '../../data/case';
import { LABEL_GAP, LABEL_LINE, NODE_SIZE, wrapLabel } from '../../graph/geometry';
import type { Point } from '../../data/types';

export const R = NODE_SIZE / 2;
const CHAR = 6.6; // IBM Plex Mono 11 px advances 0.6 em

export type Box = { x0: number; y0: number; x1: number; y1: number };
/** An Entity's footprint: its node and its label block. */
export function footprint(id: string, p: Point): Box[] {
  const e = entityById.get(id)!;
  const lines = wrapLabel(e);
  const w = Math.max(...lines.map((l) => l.length)) * CHAR;
  const top = p.y + R + LABEL_GAP + (e.isSubject ? 2.5 : 0);
  return [
    { x0: p.x - R, y0: p.y - R, x1: p.x + R, y1: p.y + R },
    { x0: p.x - w / 2, y0: top, x1: p.x + w / 2, y1: top + lines.length * LABEL_LINE },
  ];
}
export const hit = (a: Box, b: Box, gap = 4) => a.x0 < b.x1 + gap && b.x0 < a.x1 + gap && a.y0 < b.y1 + gap && b.y0 < a.y1 + gap;

/** Distance from p to the segment ab. */
export function toSegment(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x, dy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}
/** Does the segment ab cross the box? Sampled every 2 px, which is finer than any gap that would read. */
export function crosses(box: Box, a: Point, b: Point): boolean {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2);
  for (let i = 0; i <= n; i++) {
    const x = a.x + ((b.x - a.x) * i) / n, y = a.y + ((b.y - a.y) * i) / n;
    if (x > box.x0 && x < box.x1 && y > box.y0 && y < box.y1) return true;
  }
  return false;
}
