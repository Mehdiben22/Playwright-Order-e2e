import { Page, expect } from '@playwright/test';

function parseMoney(text: string): number {
  // e.g. "Item total: $39.98" or "$39.98"
  const match = text.match(/(\d+(\.\d+)?)/);
  if (!match) throw new Error(`Cannot parse money from: "${text}"`);
  return Number(match[1]);
}

export class CheckoutPage {
  constructor(private page: Page) {}

  // Step one
  firstName = () => this.page.locator('[data-test="firstName"]');
  lastName = () => this.page.locator('[data-test="lastName"]');
  postalCode = () => this.page.locator('[data-test="postalCode"]');
  continueBtn = () => this.page.locator('[data-test="continue"]');

  // Step two (overview)
  finishBtn = () => this.page.locator('[data-test="finish"]');
  itemTotalLabel = () => this.page.locator('.summary_subtotal_label');
  taxLabel = () => this.page.locator('.summary_tax_label');
  totalLabel = () => this.page.locator('.summary_total_label');

  // Complete
  completeHeader = () => this.page.locator('.complete-header');
  backHomeBtn = () => this.page.locator('[data-test="back-to-products"]');

  async fillCustomerInfo(info: { firstName: string; lastName: string; postalCode: string }) {
    await this.firstName().fill(info.firstName);
    await this.lastName().fill(info.lastName);
    await this.postalCode().fill(info.postalCode);
    await this.continueBtn().click();
  }

  async assertTotalsMakeSense() {
    const itemTotal = parseMoney(await this.itemTotalLabel().innerText());
    const tax = parseMoney(await this.taxLabel().innerText());
    const total = parseMoney(await this.totalLabel().innerText());

    // allow small rounding differences
    expect(Math.abs((itemTotal + tax) - total)).toBeLessThan(0.02);
  }

  async finish() {
    await this.finishBtn().click();
  }

  async assertComplete() {
    await expect(this.completeHeader()).toContainText('Thank you for your order');
  }

  async backHome() {
    await this.backHomeBtn().click();
  }
}
