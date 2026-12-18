import { defineConfig, devices } from '@playwright/test';
import { config } from './src/config.js';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: false, environmentInfo: { TEST_ENV: config.env } }],
  ],
  use: { trace: 'on-first-retry', screenshot: 'only-on-failure', video: 'on' },
  projects: [
    { name: 'ui', testDir: './tests/ui', use: { ...devices['Desktop Chrome'], baseURL: config.baseUrl } },
    { name: 'api', testDir: './tests/api' },
  ],
});
