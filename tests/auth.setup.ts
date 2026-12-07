import { test as setup, expect } from '../fixtures/fixtures';

setup('authenticate', async ({ loginPage, page }) => {
    await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await page.context().storageState({ path: 'playwright/.auth/user.json' });
});