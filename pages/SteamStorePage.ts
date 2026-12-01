import { Page, Locator, expect } from '@playwright/test';

export class SteamStorePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchResultLinks: Locator;
  readonly firstSearchResult: Locator;
  readonly gameTitleHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('search the store');
    this.searchResultLinks = page.locator('#search_resultsRows a');
    this.firstSearchResult = this.searchResultLinks.first();
    this.gameTitleHeader = page.locator('#appHubAppName');
  }

  async goto() {
    await this.page.goto('/');
  }

  async searchGame(gameName: string) {
    await this.searchInput.fill(gameName);
    await this.searchInput.press('Enter');
  }

  async openFirstResultAndVerify(expectedTitle: string) {
    await expect(this.firstSearchResult).toContainText(expectedTitle);
    await this.firstSearchResult.click();
    await expect(this.gameTitleHeader).toHaveText(expectedTitle);
  }

  async verifyNoResultsFound() {
    await expect(this.searchResultLinks).toHaveCount(0);
  }
}