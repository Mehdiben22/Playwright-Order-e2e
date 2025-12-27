import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  cartItems = () => this.page.locator('.cart_item');
  itemNames = () => this.page.locator('.inventory_item_name');

  checkoutBtn = () => this.page.locator('[data-test="checkout"]');
  continueShoppingBtn = () => this.page.locator('[data-test="continue-shopping"]');

  removeButtons = () => this.page.locator('button[data-test^="remove-"]');

  async goto() {
    await this.page.goto('/cart.html');
  }

  async clearCart() {
    while (await this.removeButtons().count()) {
      await this.removeButtons().first().click();
    }
  }

  // ✅ strict-mode safe when there are multiple items in cart
  async expectItemInCart(itemName: string) {
    const matching = this.itemNames().filter({ hasText: itemName });
    await expect(matching).toHaveCount(1);
  }

  async checkout() {
    await this.checkoutBtn().click();
  }
}
