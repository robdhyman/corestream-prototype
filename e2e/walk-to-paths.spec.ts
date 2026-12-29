// The first stretch of the golden flow, by real clicks: S1 to the two Paths of the Exposure answer.
import { test, expect } from './support/test';
import { advanceUntil } from './support/clock';
import { openStart } from './support/scenes';
import { node } from './support/graph';

test('S1 to the two Paths, by clicks', async ({ page }) => {
  const kharon = page.getByRole('region', { name: 'Kharon', exact: true });

  await test.step('S1: the Main Feed opens with the graph and no Kharon column', async () => {
    await openStart(page);
    await expect(node(page, 'Tarnwell Holdings Ltd.')).toBeVisible();
    await expect(kharon).toHaveCount(0);
  });

  await test.step('S2: hovering Tarnwell Holdings opens its card, and the k mark opens the question box', async () => {
    await node(page, 'Tarnwell Holdings Ltd.').hover();
    await page.getByRole('button', { name: 'Ask Kharon', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Who controls Tarnwell Holdings?' })).toBeVisible();
  });

  await test.step('K1: the suggested question opens Kharon, working, with Stop', async () => {
    await page.getByRole('button', { name: 'Who controls Tarnwell Holdings?' }).click();
    await expect(kharon).toBeVisible();
    await expect(kharon.getByRole('button', { name: 'Stop' })).toBeVisible();
    await expect(kharon.getByText('Working · see the strip above')).toBeVisible();
  });

  await test.step('S3: the run finishes and Kharon answers with two Paths', async () => {
    const paths = kharon.getByRole('region', { name: /^Path \d/ });
    await advanceUntil(page, async () => (await paths.count()) === 2, { what: 'the two Paths of the answer' });
    await expect(paths).toHaveCount(2);
    await expect(kharon.getByRole('button', { name: 'Stop' })).toHaveCount(0);
  });
});
