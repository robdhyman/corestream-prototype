// Proofs of the shared setup itself: the options a test file can turn on, and that the suite's facts match the app.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, expect, LAPTOP, PAUSED_AT } from './support/test';
import { INTRO_SEEN_KEY, INTRO_SEEN_VALUE } from '../src/state/storageKeys';
import { SCENE_IDS, openScene, openStart, stepToScene } from './support/scenes';
import { graphTransform, graphWorld, timeline } from './support/graph';
import { advance, advanceUntil } from './support/clock';

const seen = (page: import('@playwright/test').Page) => page.evaluate((k) => window.localStorage.getItem(k), INTRO_SEEN_KEY);

test('the suite lists the same scenes, in the same order, as the app', () => {
  const source = readFileSync(fileURLToPath(new URL('../src/state/scenes.ts', import.meta.url)), 'utf8');
  const ids = [...source.matchAll(/\{ id: '([A-Z0-9]+)', label:/g)].map((m) => m[1]);
  expect(ids).toEqual([...SCENE_IDS]);
});

test('by default the introduction counts as seen', async ({ page }) => {
  await openStart(page);
  expect(await seen(page)).toBe(INTRO_SEEN_VALUE);
});

test.describe('a first visitor', () => {
  test.use({ firstVisit: true });
  test('arrives with the "seen" flag unset, and a reload leaves it unset', async ({ page }) => {
    await openStart(page);
    expect(await seen(page)).toBeNull();
    await page.reload();
    expect(await seen(page)).toBeNull();
  });
});

test.describe('the second window size', () => {
  test.use({ viewport: LAPTOP });
  test('a file that opts in runs at 1440 × 800', async ({ page }) => {
    await openStart(page);
    expect(page.viewportSize()).toEqual({ width: 1440, height: 800 });
  });
});

test('other walks run at 1520 × 1088', async ({ page }) => {
  test.skip(process.env.E2E_VIEWPORT === 'laptop', 'the whole run was asked for at the second size');
  await openStart(page);
  expect(page.viewportSize()).toEqual({ width: 1520, height: 1088 });
});

test('a scene opens by link, with extra parameters kept, and by stepping', async ({ page }) => {
  await openScene(page, 'S5', { case: 'case-03' });
  expect(new URL(page.url()).searchParams.get('scene')).toBe('S5');
  expect(new URL(page.url()).searchParams.get('case')).toBe('case-03');
  await expect(page.getByText('Version 2').first()).toBeVisible();

  await stepToScene(page, 'S5');
  await expect(page.getByText('Version 2').first()).toBeVisible();
});

test('the graph\'s transform is read where a graph is drawn; the Timeline has none', async ({ page }) => {
  await openScene(page, 'S5');
  expect(await graphTransform(page)).toMatch(/^translate\(.+px, .+px\) scale\(.+\)$/);
  await openScene(page, 'S6B');
  await expect(timeline(page)).toBeVisible();
  await expect(graphWorld(page)).toHaveCount(0);
});

test('time stands still until a walk moves it, and a reload does not restart it', async ({ page }) => {
  const now = () => page.evaluate(() => Date.now());
  await openStart(page);
  expect(await now()).toBe(PAUSED_AT.getTime());
  await advance(page, 250);
  expect(await now()).toBe(PAUSED_AT.getTime() + 250);
  await page.reload();
  expect(await now()).toBe(PAUSED_AT.getTime() + 250);
});

test('a wait that runs out says what it was waiting for', async ({ page }) => {
  await openStart(page);
  await expect(advanceUntil(page, async () => false, { what: 'something that never comes', limit: 300 }))
    .rejects.toThrow('still waiting for something that never comes after 300 ms');
});
