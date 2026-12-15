import { test, expect } from '@playwright/test';

test('verify playwright', async ({ page }) => {
  await page.goto('https://sureshitacademy.in/hrms/login.php');
  console.log('Application Opened');

  await expect(page).toHaveURL('https://sureshitacademy.in/hrms/login.php');
  console.log('URL Verified');

  await page.locator('input[name="txtUserName"]').fill('sureshit');
  await page.locator('input[name="txtPassword"]').fill('sureshit');
  await page.locator('input[name="Submit"]').click();
  console.log('Login Completed');

  await expect(page).toHaveTitle('SureshIT');
  console.log('Page Title is Verified');

  const logoutLink = page.getByRole('link', { name: 'Logout' });
  await expect(logoutLink).toBeVisible();
  await logoutLink.click();
  console.log('Logout Completed');
});