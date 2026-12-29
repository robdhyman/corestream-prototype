// Ticket 14: the toggle can show any Version in any Arrangement, so every Version must have all three.
// Seams: caseData.arrangements (where the Graph draws each Entity; an Entity with no position is not drawn) and
// timelineRows (what the timeline draws). Versions 2–4 are checked for every set of Changes the user can accept in S4.
import { describe, expect, it } from 'vitest';
import { caseData, linkById } from '../data/case';
import { proposalById, versionContent, type Decisions, type VersionContent } from '../data/story';
import { timelineRows } from '../graph/Timeline';
import { R, crosses, footprint, hit, toSegment } from './support/collisions';

const P1 = proposalById('P1').changes.map((c) => c.id);

/** Every non-empty set of P1 Changes the user can accept. */
const decisionSets: Decisions[] = Array.from({ length: (1 << P1.length) - 1 }, (_, n) =>
  Object.fromEntries(P1.map((id, i) => [id, !!((n + 1) & (1 << i))])));

const versions: { name: string; content: VersionContent }[] = [
  { name: 'v1', content: versionContent('v1') },
  { name: 'b1', content: versionContent('b1') },
  ...decisionSets.flatMap((d) => (['v2', 'v3', 'v4'] as const).map((id) => ({
    name: `${id} (${P1.filter((c) => d[c]).join('+')})`, content: versionContent(id, d),
  }))),
];

describe.each(['radial', 'ownership'])('the %s Arrangement', (id) => {
  const arrangement = caseData.arrangements.find((a) => a.id === id)!;
  const at = (e: string) => arrangement.positions[e];

  it.each(versions)('places every Entity of $name', ({ content }) => {
    expect([...content.entityIds].filter((e) => !at(e))).toEqual([]);
  });

  it.each(versions)('draws no two Entities of $name on top of each other', ({ content }) => {
    const ids = [...content.entityIds];
    const clashes: string[] = [];
    ids.forEach((a, i) => ids.slice(i + 1).forEach((b) => {
      if (footprint(a, at(a)).some((fa) => footprint(b, at(b)).some((fb) => hit(fa, fb)))) clashes.push(`${a}/${b}`);
    }));
    expect(clashes).toEqual([]);
  });

  // A Link drawn through a node reads as a Link to it. (Grazing a label is tolerated: Figma's radial does it once,
  // L17 past Kalinga's label, and Version 2's ownership does it once, L12 past Ganga Vikas's.)
  it.each(versions)('runs no Link of $name through an Entity it does not join', ({ content }) => {
    const through: string[] = [];
    for (const lid of content.linkIds) {
      const l = linkById.get(lid)!;
      for (const e of content.entityIds) {
        if (e === l.source || e === l.target) continue;
        if (toSegment(at(e), at(l.source), at(l.target)) < R + 6) through.push(`${lid}×${e}`);
      }
    }
    expect(through).toEqual([]);
  });
});

describe('the ownership Arrangement, placed for ticket 14', () => {
  const at = (e: string) => caseData.arrangements.find((a) => a.id === 'ownership')!.positions[e];
  // The logistics chain that Version 1 and Branch B hold was never drawn this way before; it clears labels too.
  it.each(versions)('runs no logistics Link of $name across a label', ({ content }) => {
    const through: string[] = [];
    for (const lid of content.linkIds) {
      const l = linkById.get(lid)!;
      if (l.kind !== 'logistics') continue;
      for (const e of content.entityIds) {
        if (e === l.source || e === l.target) continue;
        if (crosses(footprint(e, at(e))[1], at(l.source), at(l.target))) through.push(`${lid}×${e}`);
      }
    }
    expect(through).toEqual([]);
  });
});

describe('the timeline Arrangement', () => {
  it.each(versions)('gives every Link of $name a row, so every Entity appears', ({ content }) => {
    const rows = timelineRows(content.linkIds);
    expect(rows.map((l) => l.id).sort()).toEqual([...content.linkIds].sort());
    const shown = new Set(rows.flatMap((l) => [l.source, l.target]));
    expect([...content.entityIds].filter((e) => !shown.has(e))).toEqual([]);
  });
});
