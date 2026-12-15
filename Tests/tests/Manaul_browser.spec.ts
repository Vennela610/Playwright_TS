import {test,chromium,firefox} from '@playwright/test';
test('Manual Browser',async() =>{ 
    // Chrome Browser
    // const browser = await chromium.launch({headless : false});
    //firebox browser
    // const browser = await firefox.launch({headless : false});
    //Edge browser
    const browser = await chromium.launch({headless : false, channel : 'msedge'});
    const context = await browser.newContext();
    const page  = await context.newPage();
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application Opened");
});