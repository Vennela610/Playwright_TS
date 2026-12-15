// Dropdown & Checkbox : 
// Test Steps : 
// launch browser 
// enter url 
// eneter username 
// enter password 
// click on login button 
// select empid from search by dropdown 
// enter empid in search for textbox 
// click on search button 
// click on check box 
// click on delete button 
// click on logout button 
// close application/browser  

// Option1 : selectOption("Visible Text/index/value");
// visible Text : The text visible for user in dropdown 
// index : index of dropdwon started from 0 
// value : value attribute provided in html code  
// Option 2 : Using Click method for  2 times 

// ************************************************************************************************************************
// Checkbox or Radio button  

// 
import {test} from '@playwright/test';
test('handling dropdown', async({page}) => { 
    //test steps 
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(2000);
    console.log("Application Opened");
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await page.locator("//input[@name = 'txtPassword']").fill('sureshit');
    await page.locator("//input[@name = 'Submit']").click();

    await page.waitForTimeout(3000);
    console.log("Login Successfully");
    //Enter into Frame 
    const frame = page.frameLocator("//iframe[@id = 'rightMenu']");
    // Slect option from dropdown using visible text option
    // await frame.locator("//select[@name = 'loc_code']").selectOption('Emp. ID');
    // Select Option from dropdown using index Option 
    // await frame.locator("//select[@name = 'loc_code']").selectOption({index : 1})
    //Select option from dropdown using value option 
    await frame.locator("//select[@name = 'loc_code']").selectOption({value : '0' });
    console.log('Dropdown Selected');
    await page.waitForTimeout(3000);
    // Enter empid in search for textbox 
    await frame.locator("//input[@name = 'loc_name']").fill('14241');
    console.log('Emp ID Entered');
    // Click on Search button 
    await frame.locator("//input[@value = 'Search']").click();
    console.log("Search button Clicked");
    await page.waitForTimeout(3000);
    console.log('Clicked on Search button');
    // Click on check box 
    await frame.locator("//input[@name = 'chkLocID[]']").check();
    console.log("checkbox clicked");
    await page.waitForTimeout(2000);
    // Click on delete button
    await frame.locator("//input[@value = 'Delete']").click();
    console.log('Delete button Clicked');
    await page.waitForTimeout(2000);
    console.log('Employee deleted');
    // CLick on logout button 
    await page.locator("//a[text() = 'Logout']").click();
    console.log("logout compleyted");
    await page.waitForTimeout(2000);



});