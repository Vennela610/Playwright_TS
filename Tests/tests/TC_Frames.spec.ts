// when we are unable to resolve the issuw with scripting by using of object identication or element locatos 
// then frame topic has been came unto picture
// how can we check if the frames are present in html or not
// right click -> inspect -> html code -> <iframe>
//                                         <frame>

// handling the frame 
// enter frame : page.frameLocator("frame details");
// exit frame : auto-exit 


// frame : inside a webpage the subform will be consider a s a frame   
import {test} from '@playwright/test';
test('mouseover', async({page}) => { 
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application got opened");
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');
    await page.waitForTimeout(2000);
    // Enter InvalidPassowrd
    await page.locator("//input[@name = 'txtPassword']").fill('sureshit');
    //Click On Login Button
    await page.locator("//input[@name = 'Submit']").click();
    await page.waitForTimeout(1000);
    console.log("Login details are entered");
    // Enter into frame 
    const frame = page.frameLocator('iframe#rightMenu');
    // Click on add button
    await frame.getByRole('button', { name: 'Add', exact: true }).click();
    await page.waitForTimeout(2000);
    console.log('Clicked on Add Buttob');
    await frame.locator("//input[@name = 'txtEmpFirstName']").fill('suresh');
    await frame.locator("//input[@name = 'txtEmpLastName']").fill('It');
    console.log('Employee first name & last name entered');
    // Click on save button 
    await frame.locator("//input[@value = 'Save']").click();
    console.log("Clicked on Save Button");
    await page.waitForTimeout(2000);
    console.log("EMployee added Successfully");
    // click on logout button
    await page.getByRole('link', { name: 'Logout' }).click();
    await page.waitForTimeout(2000);
});