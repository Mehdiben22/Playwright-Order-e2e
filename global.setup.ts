// global.setup.ts
import { chromium, firefox, FullConfig } from '@playwright/test';
import 'dotenv/config';
import fs from 'fs';

async function createStorageState(
  browserType: typeof chromium,
  path: string
) {
  const browser = await browserType.launch();
  const page = await browser.newPage();

  await page.goto(process.env.BASE_URL!);

  await page.locator('[data-test="username"]').fill(process.env.STANDARD_USER!);
  await page.locator('[data-test="password"]').fill(process.env.STANDARD_PASS!);
  await page.locator('[data-test="login-button"]').click();

  // DOM-based wait is more reliable than URL glob
  await page.waitForSelector('.inventory_list', { timeout: 15000 });

  await page.context().storageState({ path });

  await browser.close();
}

async function globalSetup(config: FullConfig) {
  fs.mkdirSync('storageStates', { recursive: true });

  await createStorageState(chromium, 'storageStates/standard.chromium.json');
  await createStorageState(firefox, 'storageStates/standard.firefox.json');
}

export default globalSetup;
