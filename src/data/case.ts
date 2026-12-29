// THE SWAP POINT for case data. Everything in the app reads the case through this module.
// Default: ticket 03's case JSON through ./from-case-03.ts (Tarnwell / Larchmere names, Version 1).
// ?case=figma loads the seed built from Figma 117:5653 + graph-data.js, which reproduces the frame exactly
// (it still carries the pre-rename names Meridian Crest and Harbour Crescent, so use it only for comparison).

import type { Arrangement, CaseData, Entity, Link } from './types';
import raw from './case-03/case.json';
import { authoredCases, type AuthoredCase } from './insights';
import { seed } from './seed-figma-117-5653';
import { fromCase03 } from './from-case-03';

const choice = new URLSearchParams(window.location.search).get('case');
export const caseData: CaseData = choice === 'figma' ? seed : fromCase03();

/** An authored Insight and the Feed card that opens it (ticket 15). The card holds its headline, tag, place and date. */
export interface OpenCase extends AuthoredCase {
  feedId: string;
  insight: { id: string; tag: string; sev: 'warn' | 'danger'; title: string; place: string; publishedAt: string; author: string };
}
/** The Insight panel's headline style, as the Suryadeep Insight has it: every word capitalised. */
const headline = (t: string) => t.replace(/(^|\s)([a-z])/g, (_, gap: string, c: string) => gap + c.toUpperCase());

export const openCases: OpenCase[] = authoredCases.flatMap((c) => {
  const card = raw.feed.find((f) => f.insightId === c.insightId);
  const item = caseData.feed.find((f) => f.insightId === c.insightId);
  if (!card || !item) return []; // ?case=figma has no cards for them
  return [{
    ...c, feedId: item.id,
    insight: { id: c.insightId, tag: card.tag, sev: 'warn' as const, title: headline(card.title), place: card.place, publishedAt: card.publishedAt, author: c.author },
  }];
});
export const caseByFeedId = new Map<string, OpenCase>(openCases.map((c) => [c.feedId, c]));

// Ids are unique across the Suryadeep case and the authored ones, so one lookup serves them all. `caseData` stays the
// Suryadeep case alone: the golden flow's script reads that.
export const entityById = new Map<string, Entity>([caseData, ...openCases].flatMap((c) => c.entities.map((e): [string, Entity] => [e.id, e])));
export const linkById = new Map<string, Link>([caseData, ...openCases].flatMap((c) => c.links.map((l): [string, Link] => [l.id, l])));
/** Every Link in drawing order. */
export const allLinks: Link[] = [...linkById.values()];
export const arrangementsOf = (c: OpenCase | undefined): Arrangement[] => (c ?? caseData).arrangements;
export const subject = caseData.entities.find((e) => e.isSubject)!;
