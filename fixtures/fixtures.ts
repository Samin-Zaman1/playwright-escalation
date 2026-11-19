import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPageOverview } from '../pages/CheckoutPageOverview';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

export const test = base.extend<{ loginPage: LoginPage, inventoryPage: InventoryPage, checkoutPage: CheckoutPage, cartPage: CartPage, checkoutOverview: CheckoutPageOverview, checkoutComplete: CheckoutCompletePage }>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
  },
  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },
  checkoutOverview: async ({ page }, use) => {
    const checkoutOverview = new CheckoutPageOverview(page);
    await use(checkoutOverview);
  },
  checkoutComplete: async ({ page }, use) => {
    const checkoutComplete = new CheckoutCompletePage(page);
    await use(checkoutComplete);
  }
});

export { expect } from '@playwright/test';
