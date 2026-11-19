import { test, expect } from '../fixtures/fixtures';
test.use ({ storageState: 'playwright/.auth/user.json' });


test('should go to the inventory page and add an item to the cart', async ({ page, inventoryPage, cartPage }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
});

test('should input user information and proceed to checkout', async ({ page, checkoutPage }) => {
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    await checkoutPage.clickContinue();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
});