import { test, expect } from '@playwright/test';

test('Login_Logout', async ({ page }) => {
  await page.goto('https://sureshitacademy.in/hrms/login.php');
  console.log('Login page opened successfully');

  const username = page.locator('input[name="txtUserName"]');
  await expect(username).toBeVisible();
  await page.waitForTimeout(2000);
  await username.fill('sureshit');

  await page.locator('input[name="txtPassword"]').fill('sureshit');
  console.log('Username and password entered successfully');
    
  // await page.locator('input[name="Submit"]').click();
  await page.locator('[name = "Submit"]').tap();
  await page.waitForTimeout(2000);
  //Click on Logout Option 
  // await page.getByRole('link',{name : 'Logout'}).click();
  await page.getByRole('link',{name : 'Logout'}).tap();
  console.log("Logout Completed");
  // await page.touchscreen.tap(100,200);//simulate a tap on screen
});