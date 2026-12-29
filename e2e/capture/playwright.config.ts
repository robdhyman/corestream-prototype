// Config for capture scripts: the suite's own config, pointed at this folder's *.capture.ts files.
// Run with `npm run capture`. Pictures are taken one at a time, at double density.
import { defineConfig } from '@playwright/test';
import base from '../../playwright.config';

export default defineConfig({
  ...base,
  testDir: '.',
  testMatch: '**/*.capture.ts',
  testIgnore: [],
  fullyParallel: false,
  workers: 1,
  use: { ...base.use, deviceScaleFactor: 2 },
});
