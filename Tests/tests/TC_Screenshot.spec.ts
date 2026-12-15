// Screenshiot - we will be able to take screenshots of
// particular page 
// specfic element 
// whole page 




import {test} from '@playwright/test';
test('screenshot',async({page}) =>{ 
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application Opened");
    // Enter Username and Pasword
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await page.locator("//input[@name = 'txtPassword']").fill('sureshit'); 
    await page.waitForTimeout(3000);
    await page.locator("//input[@name = 'Submit']").click();
    await page.waitForTimeout(2000);
    console.log("Login Completed");
    // Take Scrrenshot of whole page 
    await page.screenshot({path : 'C:\\Users\\i-vennela.alavala\\OneDrive - Feuji Software Solutions Pvt Ltd\\Desktop\\Playwright_TS\\screenshots\\wholepage.png'});
    console.log("Screenshot taken");
    await page.waitForTimeout(3000);
    // Take screenshot of specfic element 
    await page.locator("//a[text() = 'Logout']").screenshot({path : 'C:\\Users\\i-vennela.alavala\\OneDrive - Feuji Software Solutions Pvt Ltd\\Desktop\\Playwright_TS\\screenshots\\element.png'});
    console.log('Elelment screenshot taken');
    // Take screenshot of particular area 
    await page.screenshot({path : 'C:\\Users\\i-vennela.alavala\\OneDrive - Feuji Software Solutions Pvt Ltd\\Desktop\Playwright_TS\\screenshots\\area.png',clip:{x:0,y:0,width : 500,height:500}});
    console.log("Particular area taken");
    // Click on Logout option
    await page.locator("//a[text() = 'Logout']").click();
    console.log("Logout Completed");
    await page.waitForTimeout(3000);
});
