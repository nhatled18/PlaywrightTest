import { test, expect } from '@playwright/test';
import categoriesData from './categories-data.json';

test.describe('Categories Data-Driven Tests', () => {
    for (const data of categoriesData) {
        test(data.testName, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            
            // Note: clicking on a category usually opens it, but some categories are empty or just list subcategories. 
            // The exact test checks if we navigate correctly
            await page.getByRole('link', { name: data.categoryName, exact: true }).first().click();
            
            if (data.expectedItemCount > 0) {
                const product = page.locator('.product-item');
                await expect(product).toHaveCount(data.expectedItemCount);
            } else {
                // For categories without a strict item count check, we just verify page landed correctly
                await expect(page.locator('.page-title h1')).toContainText(data.categoryName);
            }
        });
    }
});