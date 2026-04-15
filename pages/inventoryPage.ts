import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addItemToCart() {
    await this.page.click('text=Add to cart');
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async verifyItemInCart() {
    await expect(this.page.locator('.cart_item')).toHaveCount(1);
  }

  async removeItemFromCart() {
    await this.page.click('text=Remove');
  }

  async verifyCartIsEmpty() {
    await expect(this.page.locator('.cart_item')).toHaveCount(0);
  }
}