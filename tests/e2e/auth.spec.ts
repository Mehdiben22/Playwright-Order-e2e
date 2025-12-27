import { test, expect } from '../../src/fixtures/app.fixture';
import { users } from '../../src/data/users';

test.describe('Auth', () => {
  test('login success @smoke', async ({loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.assertLoaded();
  });

  test('locked user shows error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.locked.username, users.locked.password);
    await expect(loginPage.errorMsg()).toBeVisible();
  });
});
