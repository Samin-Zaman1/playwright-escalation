import { test, expect } from '../fixtures/fixtures';
test.use({ storageState: 'playwright/.auth/user.json' });

test('should display inventory items', async ({ page, inventoryPage }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(inventoryPage.title).toHaveText('Products');
});
