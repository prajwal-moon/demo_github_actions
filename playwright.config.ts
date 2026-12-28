import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,                        // split and run test by test
  forbidOnly: !!process.env.CI,               // fail CI if test.only is left in code
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,    // parallel processes on ONE machine
  reporter: process.env.CI ? 'blob' : 'html', // CI: raw data. Local: web page
  use: { trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
