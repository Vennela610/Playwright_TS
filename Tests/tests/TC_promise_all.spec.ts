// promise.all() is a javascript method which allow multiple asynchronous operations to run simultaneously(in parallel) 
// and waits until all of them are completed 
// syntax : 
// await Promise.all([
//     promise1,
//     promise2,
//     promise3
// ]
// );


// import { test, expect } from '@playwright/test';

// promise.all() allows multiple asynchronous operations to run simultaneously
// and waits until all of them are completed.

// Syntax:
// await Promise.all([
//     promise1,
//     promise2,
//     promise3
// ]);

import {test} from '@playwright/test';
test('promise all',async ({page}) => {
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application Opened");
    // ENter username and Password  
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await Promise.all([ 
        page.locator("//input[@name = 'txtPassword']").fill('sureshit'),
        page.locator("//input[@value = 'Login']").click()
    ]);
    await page.waitForTimeout(3000);
    console.log("Login details are entered");
    // await page.locator("//input[@name = 'txtPassword'").fill('sureshit');
    // console.log("Login details are entered");
    // // click on login button 
    // await page.locator("//input[@name = 'Submit']").click();
    // Log out the application 
    await page.getByRole('link', {name : 'Logout'}).click();
    await page.waitForTimeout(2000);
    console.log("Logout completed");
     
});

