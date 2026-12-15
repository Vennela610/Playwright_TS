// Keyboard actions : In playwright we have buitl-in API /features of keyboard actions
// Advantages : 
// 1.keyboard actions can be performed for both window and web based application 
// but playwright only supports web based application
// 2. No concept of object tdentification/element locators are required for keyboard actions


// locators : 
// page.keyboard.type("data");
// page.keyboard.press("Key details");


// Test steps :
// Launch browser 
// Enter URK 
// perform tab 
// Enter username 
// perform tab 
// enter password
// perform tab
// perform enter 
// perform tab for 2 times
// perform enter
// close application/browser 


import {test} from '@playwright/test';
test('handle Keyboard actions', async({page}) => {
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application Opened");
    //Perform Tab 
    await page.keyboard.press('Tab');
    await page.waitForTimeout(3000);
    // Enter Username 
    await page.keyboard.type('sureshit');
    await page.waitForTimeout(3000); //wait after pressing tab
    //Enter Password
    await page.keyboard.press('Tab'); 
    await page.keyboard.type('sureshit');
    await page.waitForTimeout(3000);
    //Perform Tab to move to login button  
    await page.keyboard.press('Tab');
    await page.waitForTimeout(3000);
    //Press Enter to click on login button 
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000); //wait after clicking Login button

    console.log("Login Completed");
    //Perform Tab for 2 times 
    for(let i =1; i<=2; i++) { 
        await page.keyboard.press('Tab');
        
    }
    await page.waitForTimeout(3000); //Wait after performing Tabs 
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
    console.log("Logout Completed");

});
