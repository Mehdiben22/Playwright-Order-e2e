import { test, expect } from '@playwright/test';
import { products } from '../../src/data/products';
import { CartPage } from '../../src/pages/CartPage';
import { CheckoutPage } from '../../src/pages/CheckoutPage';

test('complete checkout flow (2 items) @smoke', async ({ page }) => {
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // guard: prove we are logged in
  await page.goto('/inventory.html');
  await expect(page.locator('.title')).toHaveText('Products');

  // Clean cart first
  await cart.goto();
  await cart.clearCart();

  // Add 2 items
  await page.goto('/inventory.html');
  await page.locator(`[data-test="${products.backpack.addBtn}"]`).click();
  await page.locator(`[data-test="${products.bikeLight.addBtn}"]`).click();

  // Go cart + verify items
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/\/cart\.html$/);

  await cart.expectItemInCart(products.backpack.name);
  await cart.expectItemInCart(products.bikeLight.name);

  // Checkout step one
  await cart.checkout();
  await checkout.fillCustomerInfo({
    firstName: 'Ali',
    lastName: 'Khan',
    postalCode: '20000',
  });

  // Overview totals
  await checkout.assertTotalsMakeSense();

  // Finish + verify complete
  await checkout.finish();
  await checkout.assertComplete();

  // Back home
  await checkout.backHome();
  await expect(page).toHaveURL(/\/inventory\.html$/);
});
