import { test as setup, expect } from '../fixtures/fixtures';
import { env } from '../utils/env';

setup('authenticate', async ({ loginPage, page }) => {
    await loginPage.login(env.sauceUsername, env.saucePassword);
    await expect(page).toHaveURL(/inventory/);
    await page.context().storageState({ path: 'playwright/.auth/user.json' });
});