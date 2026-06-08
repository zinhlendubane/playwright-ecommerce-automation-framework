import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  // Locators
  get usernameInput(): Locator {
    return this.page.locator('[data-test="username"]');
  }

  get passwordInput(): Locator {
    return this.page.locator('[data-test="password"]');
  }

  get loginButton(): Locator {
    return this.page.locator('[data-test="login-button"]');
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  // Actions
  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginExpectSuccess(username: string, password: string) {
    await this.login(username, password);
    await expect(this.page).toHaveURL(/inventory/);
  }

  async loginExpectFailure(username: string, password: string) {
    await this.login(username, password);
    await expect(this.errorMessage).toBeVisible();
  }

  // Assertions
  async expectErrorMessage(text: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(text);
  }

  async expectOnLoginPage() {
    await expect(this.page).toHaveURL('/');
    await expect(this.loginButton).toBeVisible();
  }
}