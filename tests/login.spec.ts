import { test, expect } from '@playwright/test';

test('user can log in with valid credentials', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('username').fill('standard_user');
  await page.getByPlaceholder('password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Products')).toBeVisible();
});

test('locked out user sees and error', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('username').fill('locked_out_user');
  await page.getByPlaceholder('password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByTestId('error')).toBeVisible();
  await expect(page).not.toHaveURL(/inventory/);
});
