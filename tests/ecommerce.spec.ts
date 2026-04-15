import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.ts';
import { InventoryPage } from '../pages/inventoryPage.ts';
import { users } from '../data/users';

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
});

test('User can login and add item to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(users.standard.username, users.standard.password);

  await inventoryPage.addItemToCart();
  await inventoryPage.goToCart();

  await inventoryPage.verifyItemInCart();
});

test('User can remove item from cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(users.standard.username, users.standard.password);

  await inventoryPage.addItemToCart();
  await inventoryPage.goToCart();
  await inventoryPage.removeItemFromCart();

  await inventoryPage.verifyCartIsEmpty();
});

test('User can add multiple items to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(users.standard.username, users.standard.password);

  // Add multiple items
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');

  await inventoryPage.goToCart();

  await expect(page.locator('.cart_item')).toHaveCount(2);
});

test('User can complete checkout flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(users.standard.username, users.standard.password);

  await inventoryPage.addItemToCart();
  await inventoryPage.goToCart();

  await page.click('[data-test="checkout"]');

  await page.fill('[data-test="firstName"]', 'John');
  await page.fill('[data-test="lastName"]', 'Doe');
  await page.fill('[data-test="postalCode"]', '12345');

  await page.click('[data-test="continue"]');
  await page.click('[data-test="finish"]');

  await expect(page.locator('.complete-header')).toBeVisible();
});

test('Locked user cannot login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('User cannot login with invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('wrong_user', 'wrong_pass');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('User can logout successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login(users.standard.username, users.standard.password);

  // Open menu
  await page.click('#react-burger-menu-btn');

  // Logout
  await page.click('#logout_sidebar_link');

  // Verify back on login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});