import { test, expect } from '@playwright/test';
import addToCartData from './addToCart-data.json';

test.describe('Add to Cart Data-Driven Tests', () => {
    for (const data of addToCartData) {
        test(data.testName, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            
            // Navigate categories
            await page.locator('.top-menu').getByRole('link', { name: data.category }).first().click();
            if (data.subcategory) {
                await page.locator('.sub-category-grid').getByRole('link', { name: data.subcategory }).first().click();
            }
            
            // Navigate to product and add
            await page.locator('.product-item', { hasText: data.product }).locator('.button-2.product-box-add-to-cart-button').first().click();
            
            // Go to shopping cart
            await page.getByRole('link', { name: 'Shopping cart' }).first().click();
            
            // Perform actions in cart
            for (const actionName of data.cartActions) {
                await page.getByRole('button', { name: actionName }).first().click();
            }
        });
    }
});