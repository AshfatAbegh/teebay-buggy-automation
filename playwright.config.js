const { defineConfig, devices } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
// Set SLOWMO (ms) to add a delay between actions in headed mode, e.g. for a live demo:
//   SLOWMO=400 npm run test:headed
const SLOWMO = process.env.SLOWMO ? Number(process.env.SLOWMO) : 0;

module.exports = defineConfig({
  testDir: './tests/specs',
  // Generous enough to cover 30+ steps at a demo-friendly SLOWMO without timing out.
  timeout: SLOWMO ? 90_000 : 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: { slowMo: SLOWMO },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
