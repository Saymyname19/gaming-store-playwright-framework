import { Page, Locator, expect } from '@playwright/test';

export class SteamStorePage {
  // 1. Declare the variables (the items on the page)
  readonly page: Page;
  readonly searchInput: Locator;
  readonly firstSearchResult: Locator;
  readonly gameTitleHeader: Locator;

  // 2. Constructor: Runs once when the page object is created, attaching GPS pins (Locators) to elements
  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('search the store'); // Finds input box by its placeholder text
    this.firstSearchResult = page.locator('#search_resultsRows a').first(); // Finds the 1st game link in results
    this.gameTitleHeader = page.locator('#appHubAppName'); // Finds the big game title on the product page
  }

  // 3. Actions: Simple reusable functions describing what a human user does
  async goto() {
    await this.page.goto('/'); // Opens https://store.steampowered.com/
  }

  async searchGame(gameName: string) {
    await this.searchInput.fill(gameName); // Types the game name into the search box
    await this.searchInput.press('Enter'); // Presses the Enter key
  }

  async openFirstResultAndVerify(expectedTitle: string) {
    await expect(this.firstSearchResult).toContainText(expectedTitle); // Checks 1st result has the right name
    await this.firstSearchResult.click(); // Clicks that game
    await expect(this.gameTitleHeader).toHaveText(expectedTitle); // Confirms the new page shows the game title
  }
}