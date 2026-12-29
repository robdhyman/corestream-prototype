// Scenes, as a visitor reaches them: by a link, or by stepping with the ] key.
import type { Page } from '@playwright/test';

/** The fifteen scene ids, in the order src/state/scenes.ts lists them. e2e/scaffold.spec.ts checks the two agree. */
export const SCENE_IDS = ['S1', 'S2', 'K1', 'F1', 'S3', 'F3', 'S4', 'F2', 'S5', 'S6', 'S6B', 'S7', 'S7R', 'S8', 'S9'] as const;
export type SceneId = (typeof SCENE_IDS)[number];

/** Open the start page, with any extra query parameters. */
export async function openStart(page: Page, params: Record<string, string> = {}): Promise<void> {
  const q = new URLSearchParams(params).toString();
  await page.goto(q ? `./?${q}` : './');
  await page.getByRole('banner').waitFor();
}

/** Open a scene cold, from its link, with any extra query parameters. */
export async function openScene(page: Page, id: SceneId, params: Record<string, string> = {}): Promise<void> {
  await openStart(page, { ...params, scene: id });
}

/**
 * Reach a scene the other way: open the start page, then step to it with the ] key.
 * It counts key presses and does not check where it landed: the page shows no scene id. Assert on the scene.
 */
export async function stepToScene(page: Page, id: SceneId, params: Record<string, string> = {}): Promise<void> {
  await openStart(page, params);
  for (let i = 0; i < SCENE_IDS.indexOf(id); i++) await page.keyboard.press(']');
}
