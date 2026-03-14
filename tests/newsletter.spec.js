import { test, expect } from '@playwright/test';
import newsletterData from './newsletter-data.json';

test.describe('Newsletter Data-Driven Tests', () => {
    for (const data of newsletterData) {
        test(data.testName, async ({ page }) => {
            // Use timestamp to avoid 'already subscribed' message if possible, though demo site might not track it strictly
            const uniqueEmail = data.expectedResults ? `testsub_${new Date().getTime()}@example.com` : data.email;

            await page.goto('https://demowebshop.tricentis.com/');
            
            const emailInput = page.locator('#newsletter-email');
            await emailInput.fill(uniqueEmail);
            
            await page.getByRole('button', { name: 'Subscribe' }).click();

            // The output is usually displayed in an element with id newsletter-result-block
            const resultBlock = page.locator('#newsletter-result-block');
            
            // Wait for the message to appear or change
            await expect(resultBlock).toContainText(data.expectedMessage, { timeout: 5000 });
        });
    }
});