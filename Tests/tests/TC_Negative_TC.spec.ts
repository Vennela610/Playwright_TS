import{test,expect} from '@playwright/test';
test('Negative Test Case',async({page}) =>{  
    // Test Steps 
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application got opened");
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await page.waitForTimeout(2000);
    // Enter InvalidPassowrd
    await page.locator("//input[@name = 'txtPassword']").fill('suresh123');
    //Click On Login Button
    await page.locator("//input[@name = 'Submit']").click();
    await page.waitForTimeout(1000);
    console.log("Login Attempted with Invalid Credentials");
    // Verify Error meassage
   await expect(page.getByText('Invalid Login')).toHaveText('Invalid Login');
   console.log("Erroe Message Verified");
   await page.waitForTimeout(2000);



}) ;