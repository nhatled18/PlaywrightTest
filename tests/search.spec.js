import { test, expect } from '@playwright/test';
import searchData from './search-data.json'; // Import the JSON mapping

test.describe('Search Data-Driven Tests', () => {
    for (const data of searchData) {
        test(data.testName, async ({ page }) => {
            // Variable to capture alert dialog message (expected on empty search)
            let alertMessage = '';
            page.on('dialog', async dialog => {
                alertMessage = dialog.message();
                await dialog.accept();
            });

            // Navigate to homepage
            await page.goto('https://demowebshop.tricentis.com/');
            
            // Locate the search input box
            const searchInput = page.locator('#small-searchterms');
            
            // Perform search action
            await searchInput.click();
            await searchInput.fill(data.keyword);
            
            // Submit search via Enter key
            await searchInput.press('Enter');
            
            // Assertion logic based on expected results
            if (data.expectedResults) {
                // Should display at least one product matching the keyword
                const product = page.locator('.product-item').first();
                await expect(product).toBeVisible();
            } else {
                if (data.keyword === '') {
                    // Empty keyword triggers a Javascript alert dialog
                    expect(alertMessage).toContain(data.expectedMessage);
                } else {
                    // Invalid/Short keywords display a warning or result message on the page body
                    const bodyContent = page.locator('.page-body');
                    await expect(bodyContent).toContainText(data.expectedMessage);
                }
            }
        });
    }
});