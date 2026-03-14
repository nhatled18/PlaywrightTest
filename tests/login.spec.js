import { test, expect } from '@playwright/test';
import loginData from './login-data.json';

test.describe('Login Data-Driven Tests', () => {
  for (const data of loginData) {
    test(data.testName, async ({ page }) => {
      await page.goto('https://demowebshop.tricentis.com/');
      
      // Navigate to Log in page
      await page.getByRole('link', { name: 'Log in' }).click();
      
      // Fill credentials
      await page.getByRole('textbox', { name: 'Email:' }).fill(data.email);
      await page.getByRole('textbox', { name: 'Password:' }).fill(data.password);
      
      // Click Log in
      await page.getByRole('button', { name: 'Log in', exact: true }).click();
      
      // Assertions
      if (data.expectedResults) {
        // Assert email link is visible (indicates successful login)
        await expect(page.getByRole('link', { name: data.expectedMessage })).toBeVisible();
      } else {
        // Assert appropriate error messages
        const bodyText = page.locator('body');
        await expect(bodyText).toContainText(data.expectedMessage);
      }
    });
  }
});