// Web Table : displaying the data in table format on webpage.
// while working with webtable mainly we can perform 2 steps : 
// 1. Retrive Count of the table  :  count(); ----xpath
//         1. ROw count : 
//         2. col count : 
//         3. Row col count : 

// 2.Retrive data of teh table  : textContent(),innerText() --- xpath
//         1. particular cell
//         2. and whole table 


// Count is a predefined method to retrive the count of the table 

import {test} from '@playwright/test';
test('web table', async({page}) => { 
    await page.goto("file:///C:/Users/i-vennela.alavala/Downloads/WebTable.html");
    await page.waitForTimeout(3000);
    console.log('Application opened');
    // Count 
    // const rowCount =  await page.locator("//*[@id='idCourse']/tbody/tr[7]/td[4]").count(); //locator details i ttok from webtable output taking one random 
    // cell inspect -> whatever the hightlighted line (in inspect html code) from there right click -> copy ->full xpath  

    // tr[7]td[4] --> which indicates 7th row 4th column but if if i want to print only the table entire rows then locator should be like below
    const rowCount = await page.locator("//*[@id='idCourse']/tbody/tr").count();
    const colCount = await page.locator("//*[@id='idCourse']/tbody/tr[1]/td").count();//here for the column count withoutr row there will be now row,so i used tr[1]
    const row_colCount = await page.locator("//*[@id='idCourse']/tbody/tr/td").count();
    console.log("Row count : " + rowCount);
    console.log("Col Count : " + colCount);
    console.log("RowCol Count : " + row_colCount);
    console.log("******************************");
    //Data retrive from particular cell is very straight forward as example c++ 2nd row 2nd column in above webtable (refer url path)
    const particularCell = await page.locator("//*[@id = 'idCourse']/tbody/tr[7]/td[4]").textContent(); //textcontent is a predefined method used to retrive the dxata from particular cell of a table
    console.log("Retriving data: " + particularCell);
    console.log("************************************************");

    //Data --entire table 
    // Variable 
    for(let i = 1;i<=rowCount;i++){
        let Data = await page.locator("//*[@id = 'idCourse']/tbody/tr["+i+"]").innerText(); //instead of innertext() if we use textContent() then data will not come in form of table so i used innertext
        console.log(Data);
    }





});