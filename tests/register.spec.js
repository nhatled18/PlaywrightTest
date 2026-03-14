import { test, expect } from '@playwright/test';
import registerData from './register-data.json';

test.describe('Register Data-Driven Tests', () => {
  for (const data of registerData) {
    // Generate timestamp to bypass existing email validation for valid registration
    const timestamp = new Date().getTime();
    const uniqueEmail = data.expectedResults ? `testuser_${timestamp}@example.com` : data.email;

    test(data.testName, async ({ page }) => {
      await page.goto('https://demowebshop.tricentis.com/');
      await page.getByRole('link', { name: 'Register' }).click();

      // Ensure form loads
      await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();

      // Fill form with data
      if (data.gender === 'Male') {
        await page.getByRole('radio', { name: 'Male', exact: true }).check();
      } else {
        await page.getByRole('radio', { name: 'Female', exact: true }).check();
      }

      await page.getByRole('textbox', { name: 'First name:' }).fill(data.firstName);
      await page.getByRole('textbox', { name: 'Last name:' }).fill(data.lastName);
      await page.getByRole('textbox', { name: 'Email:' }).fill(uniqueEmail);

      await page.getByRole('textbox', { name: 'Password:', exact: true }).fill(data.password);
      await page.getByRole('textbox', { name: 'Confirm password:' }).fill(data.confirmPassword);
      
      // Submit form
      await page.getByRole('button', { name: 'Register' }).click();

      // Assertions
      const bodyText = page.locator('body');
      if (data.expectedResults) {
        await expect(bodyText).toContainText(data.expectedMessage);
        await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
      } else {
        await expect(bodyText).toContainText(data.expectedMessage);
      }
    });
  }
});