const { test, expect } = require('@playwright/test');

test.describe('Example Tests', () => {
  test('should have title', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('should find and click element', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const link = page.locator('text=Get started');
    await expect(link).toBeVisible();
  });
});
