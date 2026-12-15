// Wait Statements : 
// Note : playwright itself by default its having wait handling by using await command which is a inbuikt feature. 
// waitFor();          : It will wiat until provided condition has to be completed    --Condition related to webpage 
// waitForLoadState();   : IT will wait until the whole page has to be availabe. 



import {test}  from '@playwright/test';
test('wait statement test', async({page}) =>{
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    // await page.waitForTimeout(3000);
    // Enter Username and Password 
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await page.locator("//input[@name = 'txtPassword']").fill('sureshit');
    //Wait for Login button to be visisble
    await page.locator("//input[@name = 'Submit']").waitFor({state : 'visible'});
    await page.locator("//input[@name = 'Submit']").click();
    // wait for the whole page is loaded 
    await page.waitForLoadState('load');
    //Click on Logout Option 
    await page.locator("//a[text() = 'Logout']").click();
    await page.waitForTimeout(4000);
    console.log("Logout Completed");


})