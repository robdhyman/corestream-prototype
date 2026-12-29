// The browser suite: walks of the built prototype by real clicks. `npm run check` builds first, then runs this.
// Only e2e/**/*.spec.ts is a test. The unit tests in src/ belong to vitest, and e2e/capture/ holds scripts that
// take pictures; they have their own config there and never run in the suite.
//
// The environment can change four things, so that no later work has to edit this file:
//   E2E_BASE_URL=https://robdhyman.github.io/corestream-prototype/   walk a deployed copy instead of dist/
//   E2E_PORT=4321            serve dist/ on another port (two checkouts can then run at once)
//   E2E_REUSE_SERVER=1       use a preview server that is already up on that port (off by default: see below)
//   E2E_VIEWPORT=laptop      run every walk at 1440 × 800, for a cold walk of the live link. `check` never sets it.
import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

const raw = process.env.E2E_BASE_URL?.trim();
// A base address must end in a slash, or the walks' relative "./" would resolve to the host's root.
const live = raw ? raw.replace(/\/*$/, '/') : undefined;
const PORT = Number(process.env.E2E_PORT) || 4173;
const laptop = process.env.E2E_VIEWPORT === 'laptop';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  testIgnore: '**/capture/**',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  // Fail fast: a control that is not there should name itself in seconds, not after the whole test's allowance.
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: live ?? `http://localhost:${PORT}/`,
    viewport: laptop ? { width: 1440, height: 800 } : { width: 1520, height: 1088 },
    // Reduced motion for every page in the context: the graph's eases are off, so its transform can be read at once.
    contextOptions: { reducedMotion: 'reduce' },
    actionTimeout: 5_000,
    trace: 'retain-on-failure',
  },
  // The suite starts its own server and never borrows one: a server already on the port could be another
  // checkout's build, and the walk would pass or fail on the wrong tree. A busy port fails loudly instead.
  webServer: live ? undefined : {
    command: `npm run preview -- --port ${PORT} --strictPort`,
    cwd: fileURLToPath(new URL('.', import.meta.url)),
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: process.env.E2E_REUSE_SERVER === '1',
    timeout: 20_000,
  },
});
