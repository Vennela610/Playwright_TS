import { test, expect } from '@playwright/test';

test('test', async ({ page }) => { 

  await page.goto('https://sureshitacademy.in/hrms/login.php');
  await page.waitForTimeout(3000);
  await page.locator('input[name="txtUserName"]').dblclick();
  await page.locator('input[name="txtUserName"]').fill('sureshit');
  await page.waitForTimeout(3000);
  await page.locator('tr:nth-child(3) > td:nth-child(2)').click();
  await page.locator('input[name="txtPassword"]').dblclick();
  await page.locator('input[name="txtPassword"]').fill('sureshit');
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(3000);
  await page.getByRole('link', { name: 'Logout' }).click();
  await page.waitForTimeout(2000);


});