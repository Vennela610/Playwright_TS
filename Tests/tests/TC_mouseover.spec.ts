import {test} from '@playwright/test';
test('mouseover', async({page}) => { 
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application got opened");
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await page.waitForTimeout(2000);
    // Enter InvalidPassowrd
    await page.locator("//input[@name = 'txtPassword']").fill('sureshit');
    //Click On Login Button
    await page.locator("//input[@name = 'Submit']").click();
    await page.waitForTimeout(1000);
    // Perfrm hover method which is a builtin method to perform that particular method 
    await page.getByText('PIM').hover();
    // Click on add Employee menu 
    await page.getByText('Add Employee').click();
    await page.waitForTimeout(2000);
    console.log('Clicked on Add Employye menu');
    // click on logout button
    await page.getByRole('link', { name: 'Logout' }).click();
    await page.waitForTimeout(2000);

});