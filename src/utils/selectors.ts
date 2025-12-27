import { Page, Locator } from '@playwright/test';

export const byDataTest = (page: Page, value: string): Locator =>
  page.locator(`[data-test="${value}"]`);
