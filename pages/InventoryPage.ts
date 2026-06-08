import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  // Locators
  get productList(): Locator {
    return this.page.locator('[data-test="inventory-list"]');
  }

  get productItems(): Locator {
    return this.page.locator('[data-test="inventory-item"]');
  }

  get sortDropdown(): Locator {
    return this.page.locator('[data-test="product-sort-container"]');
  }

  get productNames(): Locator {
    return this.page.locator('[data-test="inventory-item-name"]');
  }

  get productPrices(): Locator {
    return this.page.locator('[data-test="inventory-item-price"]');
  }

  get cartBadge(): Locator {
    return this.page.locator('[data-test="shopping-cart-badge"]');
  }

  get cartIcon(): Locator {
    return this.page.locator('[data-test="shopping-cart-link"]');
  }

  get burgerMenu(): Locator {
    return this.page.locator('[data-test="open-menu"]');
  }

  get logoutLink(): Locator {
    return this.page.locator('[data-test="logout-sidebar-link"]');
  }

  // Actions
  async goto() {
    await this.page.goto('/inventory.html');
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async addToCartByName(productName: string) {
    const item = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName,
    });
    await item.getByRole('button', { name: /add to cart/i }).click();
  }

  async removeFromCartByName(productName: string) {
    const item = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName,
    });
    await item.getByRole('button', { name: /remove/i }).click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async logout() {
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }

  async clickProductByName(productName: string) {
    await this.page.locator('[data-test="inventory-item-name"]', {
      hasText: productName,
    }).click();
  }

  // Assertions
  async expectOnInventoryPage() {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.productList).toBeVisible();
  }

  async expectProductCount(count: number) {
    await expect(this.productItems).toHaveCount(count);
  }

  async expectCartBadgeCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async expectCartBadgeHidden() {
    await expect(this.cartBadge).not.toBeVisible();
  }

  async expectSortedByNameAZ() {
    const names = await this.productNames.allTextContents();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  }

  async expectSortedByNameZA() {
    const names = await this.productNames.allTextContents();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  }

  async expectSortedByPriceLowHigh() {
    const prices = await this.productPrices.allTextContents();
    const nums = prices.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...nums].sort((a, b) => a - b);
    expect(nums).toEqual(sorted);
  }

  async expectSortedByPriceHighLow() {
    const prices = await this.productPrices.allTextContents();
    const nums = prices.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...nums].sort((a, b) => b - a);
    expect(nums).toEqual(sorted);
  }
}