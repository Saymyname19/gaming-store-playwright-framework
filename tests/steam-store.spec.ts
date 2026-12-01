import { test, expect } from '../fixtures/baseTest';

test.describe('Steam Gaming Portal Automation', () => {
  test('@smoke Search game and verify details page', async ({ steamStorePage, page }) => {
    await steamStorePage.goto();
    await steamStorePage.searchGame('Counter-Strike 2');

    await expect(page).toHaveURL(/term=Counter-Strike/);
    await steamStorePage.openFirstResultAndVerify('Counter-Strike 2');
  });

  test('@regression Search for invalid game and verify empty results message', async ({ steamStorePage, page }) => {
    await steamStorePage.goto();
    await steamStorePage.searchGame('xyznonexistentgame999');

    await expect(page).toHaveURL(/term=xyznonexistentgame999/);
    await steamStorePage.verifyNoResultsFound();
  });
});