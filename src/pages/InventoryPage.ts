import { Page, Locator, expect } from '@playwright/test';
import { byDataTest } from '../utils/selectors';

export class InventoryPage {
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly sortSelect: Locator;

  constructor(private page: Page) {
    this.title = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortSelect = byDataTest(page, 'product-sort-container'); // data-test exists
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.title).toHaveText('Products');
    await expect(this.inventoryItems).toHaveCount(6); // Swag Labs typically displays 6 products
  }

  async openCart() {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/\/cart\.html$/);
  }

  async addProduct(addBtnDataTest: string) {
    // Example: "add-to-cart-sauce-labs-backpack"   
    await byDataTest(this.page, addBtnDataTest).click();
  }

  async removeProduct(removeBtnDataTest: string) {
    // Example: "remove-sauce-labs-backpack"
    await byDataTest(this.page, removeBtnDataTest).click();
  }

  async expectCartCount(count: number) {
    if (count === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async sort(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortSelect.selectOption(option);
  }

  async getVisiblePrices(): Promise<number[]> {
    const priceLocators = this.page.locator('.inventory_item_price');
    const count = await priceLocators.count();

    const prices: number[] = [];
    for (let i = 0; i < count; i++) {
      const txt = await priceLocators.nth(i).innerText(); // "$9.99"
      prices.push(Number(txt.replace('$', '')));
    }
    return prices;
  }
}
