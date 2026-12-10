import { test, expect } from '../fixtures/fixtures';
import { env } from '../utils/env';

test('user can log in with valid credentials', async ({ page, inventoryPage, loginPage }) => {
  await loginPage.login(env.sauceUsername, env.saucePassword);
  await expect(page).toHaveURL(/inventory/);
  await expect(inventoryPage.title).toHaveText('Products');
});
test('locked out user sees an error', async ({ page, loginPage }) => {
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(loginPage.errorMessage).toContainText('locked out');
  await expect(page).not.toHaveURL(/inventory/);
});