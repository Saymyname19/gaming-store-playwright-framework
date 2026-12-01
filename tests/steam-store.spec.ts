import { test, expect } from '../fixtures/baseTest';

test.describe('Steam Gaming Portal Automation', () => {
  test('@smoke Search game and verify details page', async ({ steamStorePage, page }) => {
    await steamStorePage.goto();
    await steamStorePage.searchGame('Counter-Strike 2');

    await expect(page).toHaveURL(/term=Counter-Strike/);
    await steamStorePage.openFirstResultAndVerify('Counter-Strike 2');
  });

  test('@regression Verify search page with mocked network response', async ({ page }) => {
    // Intercept the search page request and return a simple fake HTML response
    await page.route('**/search/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<h1>Deliver At All Costs (Mocked Result)</h1>',
      });
    });

    await page.goto('/search/?term=Deliver+At+All+Costs');

    await expect(page.getByRole('heading', { name: 'Deliver At All Costs (Mocked Result)' })).toBeVisible();
  });
});