import { test, expect } from '../fixtures/fixtures';
test.use({ storageState: 'playwright/.auth/user.json' });

test('should complete an order end to end', async ({ page, inventoryPage, cartPage, checkoutPage, checkoutOverview, checkoutComplete }) => {
    // Navigate to the inventory page and add an item to the cart
    await page.goto('https://www.saucedemo.com/inventory.html');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    await checkoutPage.clickContinue();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await checkoutOverview.clickFinish();
    await checkoutComplete.validateCompletion();
});