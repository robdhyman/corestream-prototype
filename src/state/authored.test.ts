// Ticket 15: every card in the Feed opens an Insight and a network of its own, and leaving one never costs you
// your place in another. Seams: the authored cases (data/insights), the reducer, and graphView (what the canvas draws).
import { describe, expect, it } from 'vitest';
import { caseData, entityById, linkById, openCases } from '../data/case';
import { shortName } from '../data/story';
import { markerLines, timelineRows } from '../graph/Timeline';
import { initialState, mainState, openCase, reducer, type Action, type FlowState } from './flow';
import { graphView } from './graphView';
import { sceneState } from './scenes';
import { R, crosses, footprint, hit, toSegment } from './support/collisions';

const run = (s: FlowState, ...actions: Action[]) => actions.reduce(reducer, s);
const open = (id: string): Action => ({ type: 'selectFeed', id });
const SURY = initialState.feedId;
const all = [caseData, ...openCases];
const named = openCases.map((c) => ({ name: c.insightId, c }));

describe('the Feed', () => {
  it('has an Insight behind every card', () => {
    expect(openCases).toHaveLength(6);
    expect(caseData.feed.filter((f) => f.id !== SURY).map((f) => f.id)).toEqual(openCases.map((c) => c.feedId));
  });

  it('opens a different Insight and a different network from every card', () => {
    const views = caseData.feed.map((f) => graphView(run(initialState, open(f.id))));
    const names = views.map((v) => v.entities.map((e) => e.name));
    expect(new Set(names.flat()).size).toBe(names.flat().length); // no Entity turns up in two networks
    expect(new Set(openCases.map((c) => c.insight.title)).size).toBe(6);
    expect(new Set(openCases.map((c) => c.body.join())).size).toBe(6);
  });
});

describe('ids across the cases', () => {
  it('are unique, since one lookup serves them all', () => {
    expect(entityById.size).toBe(all.flatMap((c) => c.entities).length);
    expect(linkById.size).toBe(all.flatMap((c) => c.links).length);
  });
});

describe.each(named)('$name', ({ c }) => {
  const ids = new Set(c.entities.map((e) => e.id));
  const published = c.insight.publishedAt.slice(0, 10);

  it('has one Subject, and every Entity can be reached from it', () => {
    expect(c.entities.filter((e) => e.isSubject).map((e) => e.id)).toEqual([c.subjectId]);
    const seen = new Set([c.subjectId]);
    for (let grew = true; grew;) {
      grew = false;
      for (const l of c.links) if (seen.has(l.source) !== seen.has(l.target)) { seen.add(l.source); seen.add(l.target); grew = true; }
    }
    expect([...ids].filter((id) => !seen.has(id))).toEqual([]);
  });

  it('dates and sources every Link, with nothing from after it was published', () => {
    for (const l of c.links) {
      expect([l.id, ids.has(l.source), ids.has(l.target)]).toEqual([l.id, true, true]);
      expect(l.sources?.length, l.id).toBeGreaterThan(0);
      const dates = [l.startDate!, l.endDate, ...l.sources!.map((s) => s.date)].filter((d): d is string => !!d);
      for (const d of dates) { expect(d, l.id).toMatch(/^\d{4}-\d{2}-\d{2}$/); expect(d <= published, `${l.id} ${d}`).toBe(true); }
      if (l.endDate) expect(l.endDate > l.startDate!, l.id).toBe(true);
    }
    for (const d of [...c.markers.map((m) => m.date), ...c.entities.flatMap((e) => e.listings?.map((x) => x.listingDate) ?? [])]) expect(d <= published, d).toBe(true);
  });

  it('never has an Entity more than 100% owned', () => {
    for (const id of ids) expect(c.links.filter((l) => l.kind === 'ownership' && l.target === id).reduce((n, l) => n + (l.pct ?? 0), 0), id).toBeLessThanOrEqual(100);
  });

  it.each(['radial', 'ownership'])('draws the %s Arrangement with nothing on top of anything else', (arrangement) => {
    const at = c.arrangements.find((a) => a.id === arrangement)!.positions;
    expect(Object.keys(at).sort()).toEqual([...ids].sort());
    const clashes: string[] = [];
    const list = [...ids];
    list.forEach((a, i) => list.slice(i + 1).forEach((b) => {
      if (footprint(a, at[a]).some((x) => footprint(b, at[b]).some((y) => hit(x, y)))) clashes.push(`${a}/${b}`);
    }));
    for (const l of c.links) for (const e of ids) {
      if (e === l.source || e === l.target) continue;
      if (toSegment(at[e], at[l.source], at[l.target]) < R + 6 || crosses(footprint(e, at[e])[1], at[l.source], at[l.target])) clashes.push(`${l.id}×${e}`);
    }
    expect(clashes).toEqual([]);
    // Canvas.tsx pads the frame by 240 × 160. Beside Kharon's column the stage is 776 × 1036, so this fits at 100%.
    const xs = Object.values(at).map((p) => p.x), ys = Object.values(at).map((p) => p.y);
    expect(Math.max(...xs) - Math.min(...xs)).toBeLessThanOrEqual(536);
    expect(Math.max(...ys) - Math.min(...ys)).toBeLessThanOrEqual(876);
  });

  it('reads as a timeline: every Link has a row, and its text stays left of the bars', () => {
    const rows = timelineRows(new Set(c.links.map((l) => l.id)));
    expect(rows).toHaveLength(c.links.length);
    for (const l of rows) {
      expect(14 + `${shortName(l.source)} → ${shortName(l.target)}`.length * 6.6, l.id).toBeLessThan(256);
      expect(14 + l.detail.length * 6.3, l.id).toBeLessThan(256);
    }
  });
});

describe('timeline marker labels', () => {
  it('share a line until two would run into each other', () => {
    expect(markerLines([{ x: 300, label: 'Supplier leaves', side: 'before' }, { x: 320, label: 'Grantham', side: 'after' }])).toEqual([0, 0]);
    expect(markerLines([{ x: 600, label: 'Aksu Hongtai listed', side: 'before' }, { x: 680, label: 'Screening off', side: 'before' }])).toEqual([0, 1]);
  });
});

describe('leaving an Insight and coming back', () => {
  const other = openCases[0].feedId, third = openCases[5].feedId;

  it('draws the open Insight, not the Suryadeep case', () => {
    const v = graphView(run(sceneState('S5'), open(other)));
    expect(v.entities.map((e) => e.id)).toEqual(openCases[0].entities.map((e) => e.id));
    expect(v.arrangement).toBe('radial');
    expect(v.legend).toBeNull();
  });

  // Every scene of the golden flow, left for two other Insights and come back to. K1 has a run going, S4 an open
  // Proposal, S7 a draft waiting for its outline.
  it.each(['S1', 'S2', 'K1', 'F1', 'S3', 'F3', 'S4', 'F2', 'S5', 'S6', 'S6B', 'S7', 'S7R', 'S9'])('finds %s as it was', (id) => {
    const before = sceneState(id);
    const back = run(before, open(other), open(third), open(other), open(SURY));
    const kept = ({ read: _r, parked: _p, panelTab: _t, hoverCard: _h, ...rest }: FlowState) => rest;
    expect(kept(back)).toEqual(kept(run(before, open(SURY))));
    expect(back.turns).toEqual(before.turns);
    expect(back.run).toEqual(before.run);
    expect(graphView(back).entities).toEqual(graphView(before).entities);
  });

  it('keeps the draft and its Publish button through a visit elsewhere', () => {
    const s = run(sceneState('S7R'), open(other), open(SURY));
    expect(s.insightShown).toBe('draft');
    expect(run(s, { type: 'publish' }).published).toBe(true);
  });

  it("keeps each Insight's own thread, selection and Arrangement", () => {
    const c = openCases[0];
    const s = run(initialState, open(other), { type: 'viewArrangement', arrangement: 'timeline' }, { type: 'ask', focus: { kind: 'entity', id: c.subjectId } }, { type: 'runFinish' });
    const away = run(s, open(third));
    expect(away.turns).toEqual([]);
    expect(away.viewArrangement).toBeNull();
    const back = run(away, open(other));
    expect(back.turns).toEqual(s.turns);
    expect(back.selectedEntity).toBe(c.subjectId);
    expect(run(initialState, open(other), { type: 'viewArrangement', arrangement: 'timeline' }, open(third), open(other)).viewArrangement).toBe('timeline');
  });

  it("carries Kharon's column over: open stays open, closed stays closed", () => {
    expect(run(sceneState('S3'), open(other)).kharonOpen).toBe(true);
    const closed = run(sceneState('S3'), open(other), { type: 'toggleKharon' }, open(SURY));
    expect(closed.kharonOpen).toBe(false);
    expect(closed.turns).toEqual(sceneState('S3').turns);
  });

  it('clears the unread dot for good once a card has been opened', () => {
    expect(run(initialState, open('f2'), open(SURY)).read).toEqual(['f2', SURY]);
  });

  it('brings the Update to the Suryadeep case wherever you are', () => {
    const published = run(sceneState('S7R'), { type: 'publish' }, { type: 'dismissToast' }, open(other));
    expect(published.published).toBe(true);
    const day3 = run(published, { type: 'skipAhead' });
    expect([day3.day, day3.feedId, day3.bell]).toEqual([3, SURY, 1]);
    const opened = run(day3, open(other), { type: 'toggleNotice' }, { type: 'openUpdate' });
    expect([opened.feedId, opened.viewing, opened.openProposal, opened.noticeOpen]).toEqual([SURY, 'v3', 'P3', false]);
    expect(mainState(run(opened, open(third))).viewing).toBe('v3');
  });
});

describe('Kharon on an authored Insight', () => {
  it.each(named)('answers who each Entity of $name is linked to', ({ c }) => {
    for (const e of c.entities) {
      const s = run(initialState, open(c.feedId), { type: 'ask', focus: { kind: 'entity', id: e.id } }, { type: 'runFinish' });
      const answer = s.turns.at(-1)!;
      expect(answer.kind, e.id).toBe('links');
      if (answer.kind === 'links') expect(answer.linkIds).toEqual(c.links.filter((l) => l.source === e.id || l.target === e.id).map((l) => l.id));
    }
  });

  it.each(named)('says what supports each Link of $name', ({ c }) => {
    for (const l of c.links) expect(run(initialState, open(c.feedId), { type: 'ask', focus: { kind: 'link', id: l.id } }, { type: 'runFinish' }).turns.at(-1)).toEqual({ kind: 'linkSources', linkId: l.id });
  });

  it("stays off the golden flow's script, whatever is typed", () => {
    for (const text of ['Generate new Insight', 'Who controls Tarnwell Holdings?', 'Add this path to the Insight', 'Show the original', 'Timeline', 'Who is Suryadeep linked to?']) {
      const s = run(initialState, open('f2'), { type: 'send', text });
      expect(s.turns.at(-1), text).toEqual({ kind: 'cant', reason: 'offScript' });
      expect(openCase(s)?.feedId).toBe('f2');
      expect(s.prompts.length).toBeGreaterThan(0);
    }
  });

  it('offers a question it has not answered yet', () => {
    const s = run(initialState, open('f2'), { type: 'toggleKharon' });
    expect(s.prompts).toEqual(['Who is Kalliste Dawn linked to?']);
    const next = run(s, { type: 'send', text: s.prompts[0] }, { type: 'runFinish' });
    expect(next.prompts).toEqual(['Who is Strandholm linked to?']);
  });
});
