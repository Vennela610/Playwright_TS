// File upload using -playwright : 
// Manual Options :                Automation
// 1. Click on button                  unable to do 
// 2. Drag & Drop                      same unable
// 3. File Path                            path of the file
//                                         predefined method name : setInputFiles("path of the file")

import {test} from '@playwright/test';
test('File_upload handle' , async({page}) => { 
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application Opened");
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await page.locator("//input[@name = 'txtPassword']").fill('sureshit');
    await page.locator("//input[@name = 'Submit']").click();
    await page.waitForTimeout(3000);
    console.log("Login Completed Successfully");
    // Enter into Frame 
    const frame = await page.frameLocator("//iframe[@id = 'rightMenu']");
    // Click on add button 
    await frame.locator("//input[@value = 'Add']").click();
    await page.waitForTimeout(3000);
    // Enter Employee first and last name 
    await frame.locator("//input[@name = 'txtEmpFirstName']").fill('playwright');
    await frame.locator("//input[@name = 'txtEmpLastName']").fill('Typescript');
    //Upload file 
    await frame.locator("//input[@type = 'file']").setInputFiles('C:\\Users\\i-vennela.alavala\\Downloads\\50_TypeScript_InterviewPrograms.pdf');
    await page.waitForTimeout(3000);
    console.log('File Uploaded Successfully');
    //Click on Save button 
    await frame.locator("//input[@value = 'Save']").click();
    await page.waitForTimeout(3000);
    console.log("Employee added Successfully");
    console.log("New Employee added successfully");
    // Click on Logout Option
    await page.locator("//a[text() = 'Logout']").click();
    await page.waitForTimeout(3000);
    console.log('Logged out Sucessfully');
});