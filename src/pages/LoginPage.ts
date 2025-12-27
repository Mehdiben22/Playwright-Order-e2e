import { Page, expect } from '@playwright/test';
import { byDataTest } from '../utils/selectors';

export class LoginPage {
  constructor(private page: Page) {}

  username = () => byDataTest(this.page, 'username');
  password = () => byDataTest(this.page, 'password');
  loginBtn  = () => byDataTest(this.page, 'login-button');
  errorMsg  = () => byDataTest(this.page, 'error');

  async goto() {
    await this.page.goto('/');
  }

  async login(user: string, pass: string) {
    await this.username().fill(user);
    await this.password().fill(pass);
    await this.loginBtn().click();
  }

  async assertOnLoginPage() {
    await expect(this.loginBtn()).toBeVisible();
  }
}
