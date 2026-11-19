import { test as setup, expect } from '../fixtures/fixtures';

setup('authenticate', async ({ loginPage, page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await page.context().storageState({ path: 'playwright/.auth/user.json' });
});