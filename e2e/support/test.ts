// What every walk gets. Import `test` and `expect` from here, never from @playwright/test.
//
//   - A console error or a page error, on any page of the test, fails the test.
//   - Time stands still. The page's clock is paused before it loads; move it with `advance` or `advanceUntil`
//     (./clock). It stays paused, and keeps the time a walk has moved it to, through reloads and further gotos.
//   - Reduced motion is on (set in the config), so the graph's eases are off and its transform can be read at once.
//   - The introduction counts as already seen, so it is never in a walk's way.
//
// Options a test file turns on with `test.use({ ... })`, at the top of the file or inside a `test.describe`:
//   firstVisit: true   leave the "seen" flag alone, to arrive as a true first visitor (it stays unset on reload).
//   viewport: LAPTOP   the second window size, for checks whose answer depends on the stage's size. Two describes
//                      in one file, one with it and one without, run the same check at both sizes.
//
// The suite can also be pointed at a deployed copy, or run whole at the second size: see playwright.config.ts.
//
// This file, ./clock, ./scenes and ./graph are the shared setup. A walk adds its own test file and does not edit
// them. A new helper that several walks need goes in its own new module in this folder.
import { test as base, expect } from '@playwright/test';
import { INTRO_SEEN_KEY, INTRO_SEEN_VALUE } from '../../src/state/storageKeys';
import { STORY_START } from './clock';

/** The spec's second window size: a common laptop browser window. */
export const LAPTOP = { width: 1440, height: 800 } as const;

type Options = { firstVisit: boolean };
type Auto = { walkSetup: void };

export const test = base.extend<Options & Auto>({
  firstVisit: [false, { option: true }],

  walkSetup: [async ({ page, context, firstVisit }, use, testInfo) => {
    const problems: string[] = [];
    context.on('console', (m) => { if (m.type() === 'error') problems.push(`console error: ${m.text()}`); });
    context.on('weberror', (e) => problems.push(`page error: ${e.error().message}`));

    // The installed clock runs until it is paused, so pause it a moment ahead: pausing at the install time itself
    // fails whenever a millisecond has already passed ("cannot fast-forward to the past").
    await page.clock.install({ time: STORY_START });
    await page.clock.pauseAt(PAUSED_AT);
    if (!firstVisit) {
      await context.addInitScript(([key, value]) => {
        try { window.localStorage.setItem(key, value); } catch { /* storage refused: the walk carries on */ }
      }, [INTRO_SEEN_KEY, INTRO_SEEN_VALUE]);
    }

    await use();

    expect(problems, `the page reported errors during "${testInfo.title}"`).toEqual([]);
  }, { auto: true }],
});

/** The page's time when a walk begins, before any `advance`. */
export const PAUSED_AT = new Date(STORY_START.getTime() + 1_000);

export { expect };
