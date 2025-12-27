import { test, expect } from '@playwright/test';
import { byDataTest } from '../../src/utils/selectors';
import { products } from '../../src/data/products';

test('add item to cart updates badge @smoke', async ({ page }) => {
  await page.goto('/inventory.html');

  // guard: prove we are logged in
  await expect(page.locator('.title')).toHaveText('Products');

  await byDataTest(page, products.backpack.addBtn).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.locator('.inventory_item_name')).toContainText(products.backpack.name);
});
