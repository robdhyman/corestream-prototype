// Time in a walk. The page's clock is paused from before load (./test), so Kharon's steps, the draft, the toast,
// the hover card's close and the graph's tween move only when a walk says so. No walk sleeps on the wall clock.
import type { Page } from '@playwright/test';

/** Where the clock is installed; it is paused one second later. The story's own dates come from the case data, not from this. */
export const STORY_START = new Date('2026-10-28T10:00:00Z');

/**
 * Move the page's clock on by `ms`, in slices, so that a timer set by one step fires before the next slice.
 * Follow it with an assertion on what is now on screen.
 */
export async function advance(page: Page, ms: number, slice = 100): Promise<void> {
  for (let left = ms; left > 0; left -= slice) await page.clock.runFor(Math.min(slice, left));
}

/**
 * Move the clock on in slices until `done` holds. Fails, naming `what` was awaited, after `limit` ms of the
 * page's own time. Use it where the number of timed steps is the app's business, not the walk's.
 */
export async function advanceUntil(
  page: Page, done: () => Promise<boolean>, opts: { what?: string; limit?: number; slice?: number } = {},
): Promise<void> {
  const { what = 'the awaited state', limit = 30_000, slice = 100 } = opts;
  for (let spent = 0; spent <= limit; spent += slice) {
    if (await done()) return;
    await page.clock.runFor(slice);
  }
  throw new Error(`still waiting for ${what} after ${limit} ms of the page's own time`);
}
