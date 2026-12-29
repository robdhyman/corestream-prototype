// Reading the graph as it is drawn.
import type { Locator, Page } from '@playwright/test';

/** A node on the graph, by its Entity's name. */
export const node = (page: Page, name: string): Locator => page.getByRole('button', { name, exact: true }).and(page.locator('.g-node'));

/** The graph's world: the element the camera moves. Absent where the Timeline is drawn instead (S6, S6B). */
export const graphWorld = (page: Page): Locator => page.locator('.g-world');

/** The Timeline, drawn in place of the graph in S6 and S6B. */
export const timeline = (page: Page): Locator => page.locator('svg.tl-svg');

/**
 * The graph's camera: the inline transform on its world element. It waits for the graph to be there, and fails
 * if it is not, so a graph that has not mounted is never mistaken for "no graph". For a scene that draws the
 * Timeline, assert on `timeline(page)` instead. Read from the inline style, which changes at once, not from the
 * computed style, which eases.
 */
export async function graphTransform(page: Page): Promise<string> {
  const world = graphWorld(page);
  await world.waitFor({ state: 'attached' });
  return world.evaluate((el) => (el as SVGElement).style.transform);
}
