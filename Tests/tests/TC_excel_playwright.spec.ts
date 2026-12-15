import * as XLSX from 'xlsx';
import {test} from '@playwright/test';
test('Excel_playwright',async ({page}) =>{ 
    const workbook = XLSX.readFile("C:\\Users\\i-vennela.alavala\\OneDrive - Feuji Software Solutions Pvt Ltd\\playwright_excel.xlsx");
    const sheet = workbook.Sheets["Sheet1"];
    const data : any[] = XLSX.utils.sheet_to_json(sheet);
    console.log(data);  
    let excelusername = data[0].username;
    let excelpassword = data[0].password;
    console.log("Username : " + excelusername);
    console.log("Password  : " + excelpassword);
    console.log("******************************");
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.waitForTimeout(3000);
    console.log("Application Opened");
    // Enter username and password from excel
    await page.locator("//input[@name = 'txtUserName']").fill(excelusername);
    await page.locator("//input[@name = 'txtPassword']").fill(excelpassword);
    console.log("username & password entered successfully");
    await page.locator("//input[@name = 'Submit']").click();
    console.log("Login Completed");

});