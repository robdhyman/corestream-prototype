// The authored Insights behind the Feed's other six cards (ticket 15). Each is a small fictional case of its own:
// a Subject, its Entities and dated Links with sources, the Insight's text, and all three Arrangements.
// They have one Version and no script: the Suryadeep case (../case-03) stays the only one the golden flow runs on.
// The card in the Feed gives an Insight its headline, tag, place and date, so those live in one place (case.json).
// Every firm, person, ship and document is invented. Real public bodies, lists and ports appear only as such.

import type { Arrangement, Confidence, Entity, EntityKind, Glyph, Link, LinkKind, Listing, Point, Source } from '../types';

/** A dated line on the timeline Arrangement. The label sits before or after it. */
export interface TimelineMarker { date: string; label: string; side: 'before' | 'after' }

export interface AuthoredCase {
  /** Matches the Feed card's insightId. */
  insightId: string;
  subjectId: string;
  author: string;
  dek: string;
  body: string[];
  entities: Entity[];
  links: Link[];
  arrangements: Arrangement[];
  markers: TimelineMarker[];
}

const GLYPH: Partial<Record<EntityKind, Glyph>> = {
  person: 'person', port: 'anchor', vessel: 'anchor', authority: 'account_balance', agreement: 'description',
};

type EntityExtra = Pick<Partial<Entity>, 'shortName' | 'note' | 'flag' | 'listings' | 'isSubject' | 'badges' | 'labelLines'> & { high?: boolean };

/** `high` draws the Entity red, as the Suryadeep case does for risk: high. A listing brings its badge. */
export function entity(id: string, kind: EntityKind, name: string, jurisdiction: string, place: string, x: EntityExtra = {}): Entity {
  const { high, badges = [], ...rest } = x;
  return {
    id, kind, name, jurisdiction, place, ...rest,
    tier: high ? 'risk' : kind === 'agreement' ? 'event' : 'entity',
    glyph: GLYPH[kind] ?? 'domain',
    badges: x.listings?.length ? [...badges, 'listed'] : badges,
  };
}

type LinkExtra = { pct?: number; until?: string; note?: string };

/** One source per Link, so the Link takes its Confidence. `until` ends the Link: it draws as former. */
export function link(
  id: string, from: string, to: string, kind: LinkKind, detail: string, since: string,
  source: [title: string, publisher: string, date: string], confidence: Confidence = 'high', x: LinkExtra = {},
): Link {
  const [title, publisher, date] = source;
  const s: Source = { title, publisher, date, confidence, ...(x.note ? { note: x.note } : {}) };
  return {
    id, source: from, target: to, kind, detail, startDate: since, confidence, sources: [s],
    ...(x.pct != null ? { pct: x.pct } : {}), ...(x.until ? { endDate: x.until, former: true } : {}), directed: kind === 'ownership',
  };
}

export const uflpa = (listingDate: string): Listing => ({
  name: 'UFLPA Entity List', authority: 'Forced Labor Enforcement Task Force, US Department of Homeland Security', listingDate,
});
export const ofacSdn = (listingDate: string): Listing => ({
  name: 'OFAC SDN List', authority: 'Office of Foreign Assets Control, US Department of the Treasury', listingDate,
});

/** Hand-checked coordinates, sized so the whole graph fits the canvas at 100% (state/authored.test.ts holds them to it). */
export function arrangements(radial: Record<string, [number, number]>, ownership: Record<string, [number, number]>): Arrangement[] {
  const size = { width: 1737, height: 1036 }; // the Figma Graph frame, as the Suryadeep case
  const points = (o: Record<string, [number, number]>): Record<string, Point> => Object.fromEntries(Object.entries(o).map(([id, [x, y]]) => [id, { x, y }]));
  return [
    { id: 'radial', name: 'Radial', size, positions: points(radial) },
    { id: 'ownership', name: 'Ownership hierarchy', size, positions: points(ownership) },
  ];
}
