import { test, expect } from '@playwright/test';
import cartData from './cart-data.json';

test.describe('Cart Data-Driven Tests', () => {
  for (const data of cartData) {
    test(data.testName, async ({ page }) => {

      await page.goto(data.url);
      await page.waitForLoadState('networkidle');

      // Tìm product item
      const productItem = page.locator('.product-item')
        .filter({ hasText: data.product })
        .first();

      await expect(productItem).toBeVisible({ timeout: 10000 });

      // Kiểm tra có button "Add to cart" trên list không
      const btnOnList = productItem.locator('.button-2.product-box-add-to-cart-button');
      const btnCount = await btnOnList.count();

      if (btnCount > 0) {
        // Có button trên list → click luôn
        await btnOnList.dispatchEvent('click');
      } else {
        // Không có button → vào trang chi tiết sản phẩm
        await productItem.locator('.product-title a').click();
        await page.waitForLoadState('networkidle');

        // Chọn option đầu tiên nếu có dropdown
        for (const select of await page.locator('.product-variant-line select').all()) {
          await select.selectOption({ index: 1 });
        }

        // Click "Add to cart" trên trang chi tiết
        await page.getByRole('button', { name: 'Add to cart' }).first().click();
      }

      // Verify thông báo thành công
      await expect(
        page.locator('#bar-notification')
      ).toContainText(data.expectedMessage, { timeout: 10000 });
    });
  }
});