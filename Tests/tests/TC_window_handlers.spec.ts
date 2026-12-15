// Window handlers : Navigate from one window to another window

// According to automation one tab = one window
// If i wnat to work with more than one window 
// bringToFront();  ---->

// onetab eqaul to one newContext() which is a predefined method 


// here from browser we are searching for the tab which is a newcontext from there we will use pages 
// from pages we will perform the actions.


import{test} from '@playwright/test';
test('window handler',async({browser}) => { 
    // const context  = await browser.newContext();
    // const page = await context.newPage(); 
    const tab1 = await browser.newContext();
    const page1 = await tab1.newPage();
    page1.goto("https://sureshitacademy.in/hrms/login.php");
    await page1.waitForTimeout(3000);
    console.log("1st window opened successfully");


});