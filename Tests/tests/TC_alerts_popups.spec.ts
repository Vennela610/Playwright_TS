// We are not able to genrate alerts & popup with the palywrightss
// Handling the alert ---- Retrive the text and clickimg on Ok button
// Alert -- If the button has been available on alert page then we can handle by using
// playwright in-built methods like     accept();  ------>OK/Yes Button 
                                        // dismiss(); -------->Cancel/No Button 
                                        // message(); -------> to Retrive text from alert


                                        // all above methodds are available in one particular class which will be taking 
                                        // with one common class which is a dialog class.


//  Listeners : which is used to execute automatically  "whenever its realated action"  is triigered/Performed    
// best example for listener supoose there is a student and trainer then 


// student                                  Trainer  
// Respond                 ----->      Asking the quetsion
// Listener                ------>     Required actions




// on - listener 
// page.on('dialog',async(dialog)) {
//     dialog.accept();
//     dialog.dismiss();
//     console.log(dialog.message());
// }









import {test} from '@playwright/test';

test('handle alert', async({page}) => { 

    // Handling alert
    page.on('dialog', async(dialog) => {
        console.log("Alert Message: " + dialog.message());

        // Wait 3 seconds so that we can see the alert
        await page.waitForTimeout(3000);

        // Click on OK button
        await dialog.accept();
    });

    // Test steps
    await page.goto("https://sureshitacademy.in/hrms/login.php");

    await page.waitForTimeout(2000);

    console.log("Application Opened");

    // Enter Username
    await page.locator("//input[@name = 'txtUserName']").fill('sureshit');

    // Click on Login button
    await page.locator("//input[@name = 'Submit']").click();

    await page.waitForTimeout(1000);

    // Enter Password
    await page.locator("//input[@name = 'txtPassword']").fill('sureshit');

    // Click on Login button after entering password
    await page.locator("//input[@name = 'Submit']").click();

    await page.waitForTimeout(2000);

    // Logout
    await page.getByRole('link',{name : 'Logout'}).click();

    console.log('Logout Completed');

});

