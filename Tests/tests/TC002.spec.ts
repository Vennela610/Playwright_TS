import {test}  from '@playwright/test';
test('open_close_application',async({page}) =>{ 
    await page.goto('https://sureshitacademy.in/hrms/login.php');
    await page.waitForTimeout(4000);
    console.log("Application Opened");

}

);

//await command is handling 

// open_close_application -  testcase description 
// async({page}) - second argument - async method or callback function or arrow function

// {page} - Fixture - which is automatically executed and predefined setup of required action to be performed.

// Like autosetup of having - opening browser,closing Browsery