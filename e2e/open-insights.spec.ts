// Ticket 15: every card in the Feed, and every stub in the Rail, opens an Insight and a network of its own, and the
// golden flow is still there when you come back to it.
import type { Page } from '@playwright/test';
import { test, expect } from './support/test';
import { advanceUntil } from './support/clock';
import { openScene, openStart } from './support/scenes';
import { node, timeline } from './support/graph';

/** Card title, the Insight's headline as drawn, its Subject, and one Entity only its network has. */
const CARDS = [
  { card: 'Bulk carrier renamed', headline: /^Bulk Carrier Renamed And Reflagged Twice/, subject: 'MV Kalliste Dawn', only: 'Aktaion Reef Marine Ltd.', size: 12 },
  { card: "Textile exporter's largest customer", headline: /^Textile Exporter's Largest Customer/, subject: 'Thanh Lam Textile Export JSC', only: 'Kim Sa Cotton Trading Co., Ltd.', size: 12 },
  { card: 'Minority stake in freight forwarder', headline: /^Minority Stake In Freight Forwarder/, subject: 'Zarqa Bay Freight Services LLC', only: 'Quillon Ventures FZCO', size: 11 },
  { card: 'Customs broker fined', headline: /^Customs Broker Fined After Screening Lapse/, subject: 'Scheldemond Customs & Clearance NV', only: 'Zhetysu Steppe Commodities LLP', size: 12 },
  { card: "Aluminium smelter's new offtake partner", headline: /^Aluminium Smelter's New Offtake Partner/, subject: 'Karadere Alüminyum A.Ş.', only: 'Levanter Metal Ticaret Ltd. Şti.', size: 11 },
  { card: 'Recruitment agency named in audit', headline: /^Recruitment Agency Named In Audit/, subject: 'Tanjung Selasih Manpower Sdn. Bhd.', only: 'Mutiara Timur Hostel Services Sdn. Bhd.', size: 11 },
] as const;
const SURY = "UK buyer's solar module supplier";

const feedCard = (page: Page, title: string) => page.getByRole('article').filter({ hasText: title });
const rail = (page: Page) => page.getByRole('navigation', { name: 'Main Feed, collapsed' });
const stub = (page: Page, title: string) => rail(page).getByRole('button', { name: title });
const headline = (page: Page) => page.getByRole('heading', { level: 1 });
const kharon = (page: Page) => page.getByRole('region', { name: 'Kharon', exact: true });

/** The canvas and the panel both show this card's Insight, and nothing of the Suryadeep case. */
async function expectOpen(page: Page, c: (typeof CARDS)[number]) {
  await expect(headline(page)).toHaveText(c.headline);
  await expect(page.locator('.g-node')).toHaveCount(c.size);
  await expect(node(page, c.subject)).toBeInViewport({ ratio: 1 });
  await expect(node(page, c.only)).toBeInViewport({ ratio: 1 });
  await expect(node(page, 'Tarnwell Holdings Ltd.')).toHaveCount(0);
}

test('every Feed card opens its own Insight and network', async ({ page }) => {
  await openStart(page);
  await expect(page.getByLabel('Unread')).toHaveCount(2);
  for (const c of CARDS) {
    await test.step(c.subject, async () => {
      await feedCard(page, c.card).click();
      await expectOpen(page, c);
      for (const [arrangement, drawn] of [['Ownership', page.locator('.g-node')], ['Timeline', timeline(page)]] as const) {
        await page.getByRole('group', { name: 'Arrangement' }).getByRole('button', { name: arrangement }).click();
        await expect(drawn.first()).toBeVisible();
      }
      await expect(timeline(page).locator('.tl-row').first()).toBeVisible();
      await page.getByRole('group', { name: 'Arrangement' }).getByRole('button', { name: 'Radial' }).click();
      await page.getByRole('tab', { name: 'History' }).click();
      await expect(page.getByText('1 Version · newest first')).toBeVisible();
      await page.getByRole('tab', { name: 'Record details' }).click();
      await expect(page.getByRole('heading', { level: 2, name: c.subject })).toBeVisible();
    });
  }
  await expect(page.getByLabel('Unread')).toHaveCount(0);
  await feedCard(page, SURY).click();
  await expect(node(page, 'Tarnwell Holdings Ltd.')).toBeVisible();
  await expect(headline(page)).toHaveText(/^UK Buyer's Solar Module Supplier/);
});

test('every Rail stub opens its own Insight with Kharon still open, and S3 is there on the way back', async ({ page }) => {
  await openScene(page, 'S3');
  const paths = kharon(page).getByRole('region', { name: /^Path \d/ });
  await expect(paths).toHaveCount(2);
  for (const c of CARDS) {
    await test.step(c.subject, async () => {
      await stub(page, c.card).click();
      await expectOpen(page, c);
      await expect(kharon(page)).toBeVisible();
      await expect(paths).toHaveCount(0);
    });
  }
  await stub(page, SURY).click();
  await expect(paths).toHaveCount(2);
  await kharon(page).getByRole('button', { name: 'Add this path to the Insight' }).click();
  await advanceUntil(page, () => kharon(page).getByText('Review', { exact: false }).first().isVisible(), { what: 'the Proposal' });
});

test('Kharon answers from the open Insight, and asks nothing it cannot answer', async ({ page }) => {
  await openStart(page);
  await feedCard(page, CARDS[2].card).click();
  await page.getByRole('button', { name: 'Open Kharon' }).click();
  await expect(kharon(page).getByText('Zarqa Bay Insight', { exact: true })).toBeVisible();
  await kharon(page).getByRole('button', { name: 'Who is Zarqa Bay linked to?' }).click();
  await advanceUntil(page, () => kharon(page).getByText(/^Zarqa Bay has \d+ Links in this Insight/).isVisible(), { what: "Zarqa Bay's Links" });
  await expect(kharon(page).getByRole('button', { name: 'Quillon', exact: true })).toBeVisible();
  await kharon(page).getByRole('textbox', { name: 'Message for Kharon' }).fill('Generate new Insight');
  await page.keyboard.press('Enter');
  await expect(kharon(page).getByText("I can't answer that from this Insight.")).toBeVisible();
  await expect(kharon(page).getByText('propose Changes', { exact: false })).toHaveCount(0);
});

test('a run waits while you read another Insight', async ({ page }) => {
  await openScene(page, 'K1');
  await expect(kharon(page).getByRole('button', { name: 'Stop' })).toBeVisible();
  await stub(page, CARDS[0].card).click();
  await expect(kharon(page).getByRole('button', { name: 'Stop' })).toHaveCount(0);
  await page.clock.runFor(10_000);
  await stub(page, SURY).click();
  await expect(kharon(page).getByRole('button', { name: 'Stop' })).toBeVisible();
  const paths = kharon(page).getByRole('region', { name: /^Path \d/ });
  await advanceUntil(page, async () => (await paths.count()) === 2, { what: 'the two Paths of the answer' });
});

test('at 1440 × 800 no network runs under the canvas buttons', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await openStart(page);
  /** Entities whose mark or label sits under a button, or off the canvas. */
  const covered = () => page.evaluate(() => {
    const box = (e: Element) => e.getBoundingClientRect();
    const named = (e: Element) => e.getAttribute('aria-label') ?? e.textContent?.trim() ?? '';
    const buttons = [...document.querySelectorAll('button, a')].filter((b) => !b.closest('.g-node') && /^(Open in ClearView|Open Kharon|Zoom in|Reset zoom|Zoom out|Radial|Ownership|Timeline)/.test(named(b)));
    const marks = [...document.querySelectorAll('.g-node')].flatMap((n) => [n.querySelector('.body'), ...n.querySelectorAll('text')].flatMap((e) => (e && box(e).width ? [{ name: named(n), b: box(e) }] : [])));
    const stage = box(document.querySelector('.g-node')!.closest('svg')!);
    return {
      buttons: buttons.length,
      hits: marks.flatMap(({ name, b }) => [
        ...buttons.filter((u) => b.left < box(u).right && box(u).left < b.right && b.top < box(u).bottom && box(u).top < b.bottom).map((u) => `${name} under ${named(u)}`),
        ...(b.left < stage.left || b.right > stage.right || b.top < stage.top || b.bottom > stage.bottom ? [`${name} off the canvas`] : []),
      ]),
    };
  });
  for (const kharonOpen of [false, true]) {
    if (kharonOpen) await page.getByRole('button', { name: 'Open Kharon' }).click();
    for (const c of CARDS) {
      await (kharonOpen ? stub(page, c.card) : feedCard(page, c.card)).click();
      await expect(node(page, c.only)).toBeVisible();
      for (const arrangement of ['Radial', 'Ownership']) {
        await page.getByRole('group', { name: 'Arrangement' }).getByRole('button', { name: arrangement }).click();
        await page.clock.runFor(1_000); // the move between Arrangements
        const { buttons, hits } = await covered();
        expect(buttons).toBe(kharonOpen ? 7 : 8);
        expect(hits, `${c.subject}, ${arrangement}, Kharon ${kharonOpen ? 'open' : 'closed'}`).toEqual([]);
      }
    }
  }
});
