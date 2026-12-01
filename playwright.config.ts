import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: 2,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'https://store.steampowered.com',

    // 1. Takes a screenshot only when a test fails
    screenshot: 'only-on-failure',

    // 2. Records video for every test, but deletes it if it passes and keeps it if it fails
    video: 'retain-on-failure',

    // 3. Records full step-by-step DOM snapshots, console logs, and network traffic on failure
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});