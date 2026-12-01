import { test as base } from '@playwright/test';
import { SteamStorePage } from '../pages/SteamStorePage';

// Tell TypeScript what custom tools our butler can hand out
type SteamFixtures = {
  steamStorePage: SteamStorePage;
};

// Extend Playwright's built-in "test" command with our custom SteamStorePage
export const test = base.extend<SteamFixtures>({
  steamStorePage: async ({ page }, use) => {
    // 1. Setup: Create the SteamStorePage using Playwright's browser tab (page)
    const storePage = new SteamStorePage(page);
    // 2. Hand it over to the test to run
    await use(storePage);
    // 3. Teardown: Any cleanup after the test would go here automatically
  },
});

export { expect } from '@playwright/test';
