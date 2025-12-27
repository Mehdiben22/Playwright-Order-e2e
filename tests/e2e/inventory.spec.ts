import { test, expect } from '@playwright/test';
import { products } from '../../src/data/products';

test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    // Start from inventory and confirm we're logged in
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.title')).toHaveText('Products');

    // Clean cart for test independence
    await page.goto('/cart.html');
    await expect(page).toHaveURL(/\/cart\.html$/);

    const removeButtons = page.locator('button[data-test^="remove-"]');
    while (await removeButtons.count()) {
      await removeButtons.first().click();
    }

    // Back to inventory again
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('inventory page loads and shows products @smoke', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('sorting low-to-high sorts prices', async ({ page }) => {
    const sort = page.locator('[data-test="product-sort-container"]');

    await expect(sort).toBeVisible();
    await sort.selectOption('lohi');

    const prices = page.locator('.inventory_item_price');
    const count = await prices.count();

    const values: number[] = [];
    for (let i = 0; i < count; i++) {
      const txt = await prices.nth(i).innerText(); // "$9.99"
      values.push(Number(txt.replace('$', '')));
    }

    const sorted = [...values].sort((a, b) => a - b);
    expect(values).toEqual(sorted);
  });

  test('add/remove item updates cart badge', async ({ page }) => {
    await page.locator(`[data-test="${products.backpack.addBtn}"]`).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator(`[data-test="${products.backpack.removeBtn}"]`).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});
